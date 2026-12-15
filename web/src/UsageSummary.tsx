import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { sendChat } from './api'
import { providers } from './providers'
import { fetchOpenRouterUsage, onUsageChanged, readGroqUsage, type Usage } from './usage'

const HIGH_USAGE_PERCENT = 80
const groq = providers.find((p) => p.id === 'groq')

function Tile({ label, usage, children }: { label: string; usage: Usage | null; children: ReactNode }) {
  const percent = usage && Math.min(100, Math.round((usage.used / usage.limit) * 100))
  return (
    <div className={percent !== null && percent >= HIGH_USAGE_PERCENT ? 'usage-tile high' : 'usage-tile'}>
      <div className="usage-head">
        <span>{label}</span>
        <strong>{percent === null ? '—' : `${percent}% used`}</strong>
      </div>
      <progress aria-label={`${label} daily requests used`} value={percent ?? 0} max={100} />
      <small>
        {usage && <>{usage.used} of {usage.limit} requests today. </>}
        {children}
      </small>
    </div>
  )
}

export default function UsageSummary() {
  const [groqUsage, setGroqUsage] = useState(readGroqUsage)
  const [openRouterUsage, setOpenRouterUsage] = useState<Usage | null>(null)
  const [openRouterError, setOpenRouterError] = useState('')
  const [groqError, setGroqError] = useState('')
  const [checking, setChecking] = useState(false)

  const refresh = useCallback(async () => {
    setGroqUsage(readGroqUsage())
    try {
      setOpenRouterUsage(await fetchOpenRouterUsage())
      setOpenRouterError('')
    } catch (e) {
      setOpenRouterUsage(null)
      setOpenRouterError(e instanceof Error ? e.message : String(e))
    }
  }, [])

  useEffect(() => {
    void refresh()
    const stopListening = onUsageChanged(refresh)
    window.addEventListener('focus', refresh)
    return () => {
      stopListening()
      window.removeEventListener('focus', refresh)
    }
  }, [refresh])

  async function checkGroq() {
    const model = groqUsage?.model ?? groq?.defaultModel
    if (!groq?.basePath || !model) return
    setChecking(true)
    setGroqError('')
    try {
      await sendChat(groq.basePath, model, [{ role: 'user', content: 'Reply with: OK' }])
    } catch (e) {
      setGroqError(e instanceof Error ? e.message : String(e))
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="usage" role="group" aria-label="Daily usage">
      <Tile label="Groq" usage={groqUsage}>
        {groqUsage && <>Model {groqUsage.model}. </>}
        {groqError && <span className="error">{groqError} </span>}
        <button type="button" className="link" onClick={checkGroq} disabled={checking}>
          {checking ? 'Checking...' : 'Check now (costs 1 request)'}
        </button>
      </Tile>
      <Tile label="Gemini" usage={null}>
        Not available through the API.{' '}
        <a href="https://aistudio.google.com/rate-limit" target="_blank" rel="noreferrer">See AI Studio</a>
      </Tile>
      <Tile label="OpenRouter" usage={openRouterUsage}>
        {openRouterError ? <span className="error">{openRouterError}</span> : 'All free models combined.'}
      </Tile>
    </div>
  )
}
