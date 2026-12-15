// Groq reports its limits only in chat response headers, so the last reading is stored.
const STORAGE_KEY = 'groq-usage'
const CHANGED_EVENT = 'usage-changed'
const DAY_MS = 24 * 60 * 60 * 1000

export interface Usage {
  used: number
  limit: number
}

interface GroqReading extends Usage {
  model: string
  readAt: number
}

export function notifyUsageChanged() {
  window.dispatchEvent(new Event(CHANGED_EVENT))
}

export function onUsageChanged(listener: () => void): () => void {
  window.addEventListener(CHANGED_EVENT, listener)
  return () => window.removeEventListener(CHANGED_EVENT, listener)
}

export function recordRateLimit(model: string, headers: Headers) {
  const limit = Number(headers.get('x-ratelimit-limit-requests'))
  const remaining = headers.get('x-ratelimit-remaining-requests')
  if (!limit || remaining === null) return
  const reading: GroqReading = { model, limit, used: limit - Number(remaining), readAt: Date.now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reading))
}

export function readGroqUsage(): GroqReading | null {
  try {
    const reading = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as GroqReading | null
    if (!reading?.limit) return null
    // Groq gives requests back evenly over 24 hours.
    const refilled = (Date.now() - reading.readAt) / (DAY_MS / reading.limit)
    return { ...reading, used: Math.max(0, Math.ceil(reading.used - refilled)) }
  } catch {
    return null
  }
}

export async function fetchOpenRouterUsage(): Promise<Usage> {
  const response = await fetch('/api/openrouter/key')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const { data } = await response.json()
  const daily = data?.free_model_daily_requests
  if (!daily?.limit) throw new Error('No daily limit reported')
  return { used: daily.used, limit: daily.limit }
}
