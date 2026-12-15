import { useState } from 'react'
import Chat from './Chat'
import { providers } from './providers'
import UsageSummary from './UsageSummary'

export default function App() {
  const [active, setActive] = useState(providers[0].id)

  return (
    <main>
      <h1>Test Key</h1>
      <UsageSummary />
      <div className="tabs" role="tablist">
        {providers.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={p.id === active} onClick={() => setActive(p.id)}>
            {p.label}
          </button>
        ))}
      </div>
      {/* Panels stay mounted so each chat keeps its history when switching tabs. */}
      {providers.map((p) => (
        <section key={p.id} role="tabpanel" aria-label={p.label} hidden={p.id !== active}>
          {p.basePath
            ? <Chat
                label={p.label}
                basePath={p.basePath}
                defaultModel={p.defaultModel}
                keyCheckPath={p.keyCheckPath}
                modelPattern={p.modelPattern}
              />
            : <p className="muted">No {p.label} key has been set up yet.</p>}
        </section>
      ))}
    </main>
  )
}
