import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { listModels, sendChat, type Message } from './api'

interface Props {
  label: string
  basePath: string
  defaultModel?: string
  keyCheckPath?: string
  modelPattern?: RegExp
}

type KeyStatus = 'checking' | 'ok' | 'error'

const STATUS_TEXT: Record<KeyStatus, string> = {
  checking: 'Checking key...',
  ok: 'Key works',
  error: 'Key check failed',
}

const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error))

export default function Chat({ label, basePath, defaultModel = '', keyCheckPath, modelPattern }: Props) {
  const [status, setStatus] = useState<KeyStatus>('checking')
  const [models, setModels] = useState<string[]>([])
  const [model, setModel] = useState(defaultModel)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const checkKey = useCallback(async () => {
    setStatus('checking')
    setError('')
    try {
      const available = await listModels(basePath, keyCheckPath, modelPattern)
      setModels(available)
      setModel((current) => (available.includes(current) ? current : available[0] ?? ''))
      setStatus('ok')
    } catch (e) {
      setStatus('error')
      setError(errorText(e))
    }
  }, [basePath, keyCheckPath, modelPattern])

  useEffect(() => { void checkKey() }, [checkKey])
  useEffect(() => { bottomRef.current?.scrollIntoView({ block: 'nearest' }) }, [messages, sending, error])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const content = input.trim()
    if (!content || sending || !model) return

    const history: Message[] = [...messages, { role: 'user', content }]
    setMessages(history)
    setInput('')
    setError('')
    setSending(true)
    try {
      const reply = await sendChat(basePath, model, history)
      setMessages([...history, { role: 'assistant', content: reply }])
    } catch (e) {
      // Put the text back so it can be sent again.
      setMessages(messages)
      setInput(content)
      setError(errorText(e))
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="chat">
      <div className="toolbar">
        <span className={`status ${status}`}>{STATUS_TEXT[status]}</span>
        <button type="button" onClick={checkKey} disabled={status === 'checking'}>Check again</button>
        <select aria-label="Model" value={model} onChange={(e) => setModel(e.target.value)} disabled={!models.length}>
          {models.map((id) => <option key={id}>{id}</option>)}
        </select>
        <button type="button" onClick={() => setMessages([])} disabled={sending || !messages.length}>Clear</button>
      </div>

      <div className="messages" aria-live="polite">
        {!messages.length && <p className="muted">Send a message to test the {label} key.</p>}
        {messages.map((m, i) => <div key={i} className={`message ${m.role}`}>{m.content}</div>)}
        {sending && <p className="muted">Waiting for reply...</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit}>
        <input aria-label="Message" placeholder="Type a message" value={input} onChange={(e) => setInput(e.target.value)} />
        <button type="submit" className="primary" disabled={sending || !input.trim() || !model}>Send</button>
      </form>
    </div>
  )
}
