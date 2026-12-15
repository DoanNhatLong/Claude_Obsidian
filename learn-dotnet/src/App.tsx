import CodeBlock from './components/CodeBlock';
import LearningPath from './components/LearningPath';
import {
  intro,
  concepts,
  conceptsSummary,
  appTypes,
  downloadUrl,
  steps,
  programOutput,
  faqs,
  links,
} from './content';

const navLinks = [
  { href: '#what', label: 'What is .NET' },
  { href: '#build', label: 'What you can build' },
  { href: '#path', label: 'Learning path' },
  { href: '#first-program', label: 'Your first program' },
  { href: '#faq', label: 'FAQ' },
  { href: '#next', label: 'Where to go next' },
] as const;

export default function App() {
  return (
    <>
      <header className="nav">
        <nav aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <div className="hero">
          <h1>Learn .NET</h1>
          <p>{intro}</p>
          <a className="button" href="#path">
            Start learning path
          </a>
        </div>

        <section id="what">
          <h2>What is .NET</h2>
          {concepts.map((term) => (
            <p key={term.name}>
              <strong>{term.name}</strong> {term.text}
            </p>
          ))}
          <p>{conceptsSummary}</p>
        </section>

        <section id="build">
          <h2>What you can build</h2>
          <ul>
            {appTypes.map((type) => (
              <li key={type.name}>
                <strong>{type.name}</strong> – {type.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="path">
          <h2>Learning path</h2>
          <p>Follow the stages in order; each builds on the previous one.</p>
          <LearningPath />
        </section>

        <section id="first-program">
          <h2>Your first program</h2>
          <p>
            Download the SDK from{' '}
            <a href={downloadUrl} target="_blank" rel="noreferrer">
              {downloadUrl}
            </a>
            .
          </p>
          {steps.map((step, index) => (
            <div key={step.title}>
              <h3>Step {index + 1}: {step.title}</h3>
              <CodeBlock code={step.code} label={step.label} />
            </div>
          ))}
          <h3>Output</h3>
          <pre className="output">{programOutput}</pre>
        </section>

        <section id="faq">
          <h2>Common beginner questions</h2>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>

        <section id="next">
          <h2>Where to go next</h2>
          <ul className="link-list">
            {links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>
        <p>Learn .NET — a beginner&apos;s guide</p>
      </footer>
    </>
  );
}
