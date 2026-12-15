declare const __GROQ_MODEL__: string

export interface Provider {
  id: string
  label: string
  // Proxy path of an OpenAI-compatible API. Missing = tab not set up yet.
  basePath?: string
  defaultModel?: string
}

// To enable a tab: add a proxy entry in vite.config.ts, then set basePath here.
export const providers: Provider[] = [
  { id: 'groq', label: 'Groq', basePath: '/api/groq', defaultModel: __GROQ_MODEL__ },
  { id: 'gemini', label: 'Gemini' },
  { id: 'openrouter', label: 'OpenRouter' },
]
