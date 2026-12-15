import { stages } from '../content';
import { lessons } from '../lessons';
import CodeBlock from './CodeBlock';

export default function StagePage({ number }: { number: number }) {
  const stage = stages[number - 1];
  const lesson = lessons[number];
  const total = stages.length;

  const prevStage = number > 1 ? stages[number - 2] : null;
  const nextStage = number < total ? stages[number] : null;

  return (
    <main className="stage-page">
      <a href="#path">Back to learning path</a>

      <p className="stage-count">Stage {number} of {total}</p>
      <h1>{stage.title}</h1>

      <p>
        <strong>Goal:</strong> {stage.goal}
      </p>
      <p>
        <strong>Topics:</strong> {stage.topics}
      </p>

      {lesson ? (
        <>
          {lesson.sections.map((section, idx) => (
            <section key={idx}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
              <CodeBlock
                code={section.code}
                label={`${section.title} example`}
              />
              <p className="output-label">Output</p>
              <pre className="output">{section.output}</pre>
            </section>
          ))}

          <section className="exercise">
            <h2>Exercise</h2>
            <p>{lesson.exercise.task}</p>

            <ul>
              {lesson.exercise.hints.map((hint, hi) => (
                <li key={hi}>{hint}</li>
              ))}
            </ul>

            <details>
              <summary>Show solution</summary>
              <CodeBlock
                code={lesson.exercise.solution}
                label="Solution example"
              />
              <p className="output-label">Output</p>
              <pre className="output">{lesson.exercise.output}</pre>
            </details>
          </section>
        </>
      ) : (
        <>
          <p>{stage.exercise}</p>
          <p className="notice">
            The detailed lesson for this stage is not written yet.
          </p>
        </>
      )}

      <nav className="stage-nav" aria-label="Stages">
        {prevStage && (
          <a href={`#stage-${number - 1}`}>
            Previous: {prevStage.title}
          </a>
        )}
        {nextStage && (
          <a href={`#stage-${number + 1}`}>
            Next: {nextStage.title}
          </a>
        )}
      </nav>
    </main>
  );
}
