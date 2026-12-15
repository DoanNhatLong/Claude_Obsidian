export interface Message {
  role: 'user' | 'assistant'
  content: string
}

// Speech and moderation models cannot be used for chat.
const NON_CHAT_MODEL = /whisper|orpheus|guard/i

async function request<T>(url: string, body?: unknown): Promise<T> {
  const response = await fetch(url, body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : undefined)
  const text = await response.text()
  if (!response.ok) {
    let detail = text
    try {
      detail = JSON.parse(text).error?.message ?? text
    } catch {
      // Not JSON: show the raw body.
    }
    throw new Error(`HTTP ${response.status}: ${detail || response.statusText}`)
  }
  return JSON.parse(text) as T
}

export async function listModels(basePath: string): Promise<string[]> {
  const { data } = await request<{ data: { id: string }[] }>(`${basePath}/models`)
  return data.map((m) => m.id).filter((id) => !NON_CHAT_MODEL.test(id)).sort()
}

export async function sendChat(basePath: string, model: string, messages: Message[]): Promise<string> {
  const reply = await request<{ choices: { message: { content: string | null } }[] }>(
    `${basePath}/chat/completions`,
    { model, messages },
  )
  return reply.choices[0]?.message.content || '(empty reply)'
}
