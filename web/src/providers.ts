declare const __GROQ_MODEL__: string
declare const __GEMINI_MODEL__: string
declare const __OPENROUTER_MODEL__: string

export interface Provider {
  id: string
  label: string
  // Proxy path of an OpenAI-compatible API. Missing = tab not set up yet.
  basePath?: string
  defaultModel?: string
  // Endpoint that requires a valid key. Needed when the model list is public.
  keyCheckPath?: string
  // Only list models matching this pattern, e.g. to hide paid ones.
  modelPattern?: RegExp
}

// To enable a tab: add a proxy entry in vite.config.ts, then set basePath here.
export const providers: Provider[] = [
  { id: 'groq', label: 'Groq', basePath: '/api/groq', defaultModel: __GROQ_MODEL__ },
  {
    id: 'gemini',
    label: 'Gemini',
    basePath: '/api/gemini',
    defaultModel: __GEMINI_MODEL__,
    // Pro models have no free quota, 2.x models are closed to new users.
    modelPattern: /^gemini-([3-9]\.\d-flash(-lite)?|4-hydrogen)$/,
  },
  {
    id: 'openrouter',
    label: 'OpenRouter',
    basePath: '/api/openrouter',
    defaultModel: __OPENROUTER_MODEL__,
    keyCheckPath: '/key',
    modelPattern: /:free$/,
  },
]
