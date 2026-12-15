import { notifyUsageChanged, recordRateLimit } from './usage'

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

// Speech and moderation models cannot be used for chat.
const NON_CHAT_MODEL = /whisper|orpheus|guard/i

async function request<T>(url: string, body?: unknown, onHeaders?: (headers: Headers) => void): Promise<T> {
  const response = await fetch(url, body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : undefined)
  // Also runs for errors: a 429 reply still reports the limits.
  onHeaders?.(response.headers)
  const text = await response.text()
  if (!response.ok) {
    let detail = text
    try {
      // Gemini wraps errors in an array.
      const { error } = [JSON.parse(text)].flat()[0]
      // OpenRouter puts the real provider message in metadata.raw.
      detail = error?.metadata?.raw ?? error?.message ?? text
    } catch {
      // Not JSON: show the raw body.
    }
    throw new Error(`HTTP ${response.status}: ${detail || response.statusText}`)
  }
  const data = JSON.parse(text)
  // OpenRouter can report a provider error with HTTP 200.
  if (data.error) throw new Error(data.error.message ?? 'Unknown API error')
  return data as T
}

export async function listModels(basePath: string, keyCheckPath?: string, modelPattern = /./): Promise<string[]> {
  if (keyCheckPath) await request(`${basePath}${keyCheckPath}`)
  const { data } = await request<{ data: { id: string }[] }>(`${basePath}/models`)
  return data
    .map((m) => m.id.replace(/^models\//, ''))
    .filter((id) => !NON_CHAT_MODEL.test(id) && modelPattern.test(id))
    .sort()
}

export async function sendChat(basePath: string, model: string, messages: Message[]): Promise<string> {
  try {
    const reply = await request<{ choices: { message: { content: string | null } }[] }>(
      `${basePath}/chat/completions`,
      { model, messages },
      (headers) => recordRateLimit(model, headers),
    )
    return reply.choices[0]?.message.content || '(empty reply)'
  } finally {
    notifyUsageChanged()
  }
}
