import { useEffect, useRef, useState } from 'react';
import { stages } from '../content';
import { lessons } from '../lessons';
import CodeBlock from './CodeBlock';
import '../classroom.css';
import TryIt from './TryIt';
import { practice } from '../practice';

interface EditorTerminalProps {
  code: string;
  label: string;
  output: string;
}

function EditorTerminal({ code, label, output }: EditorTerminalProps) {
  return (
    <>
      <div className="editor">
        <div className="editor-tab">Program.cs</div>
        <CodeBlock code={code} label={label} />
      </div>
      <div className="terminal">
        <div className="terminal-title">Output</div>
        <pre>{output}</pre>
      </div>
    </>
  );
}

type Part =
  | {
      type: 'section';
      title: string;
      paragraphs: string[];
      code: string;
      output: string;
    }
  | {
      type: 'exercise';
      title: string;
      task: string;
      hints: string[];
      solution?: string;
      output?: string;
      hasLesson: boolean;
    };

export default function StagePage({ number }: { number: number }) {
  const stage = stages[number - 1];
  const lesson = lessons[number];
  const total = stages.length;

  const parts: Part[] = lesson
    ? [
        ...lesson.sections.map((s) => ({
          type: 'section' as const,
          title: s.title,
          paragraphs: s.paragraphs,
          code: s.code,
          output: s.output,
        })),
        {
          type: 'exercise' as const,
          title: 'Exercise',
          task: lesson.exercise.task,
          hints: lesson.exercise.hints,
          solution: lesson.exercise.solution,
          output: lesson.exercise.output,
          hasLesson: true,
        },
      ]
    : [
        {
          type: 'exercise' as const,
          title: 'Exercise',
          task: stage.exercise,
          hints: [],
          hasLesson: false,
        },
      ];

  const [current, setCurrent] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusRef = useRef(false);

  const goTo = (index: number) => {
    if (index < 0 || index >= parts.length) return;
    shouldFocusRef.current = true;
    setCurrent(index);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (shouldFocusRef.current && headingRef.current) {
      headingRef.current.focus();
    }
    shouldFocusRef.current = false;
  }, [current]);

  const part = parts[current];
  const isLast = current === parts.length - 1;
  const nextStage = number < total ? stages[number] : null;

  // Practice console challenge for the current part
  const challenge = practice[number]?.[current];

  return (
    <div className="classroom">
      <header className="class-bar">
        <a className="class-exit" href="#path">Exit to learning path</a>
        <h1>
          <span className="class-stage">Stage {number} of {total}</span> {stage.title}
        </h1>
        <span className="class-count">Part {current + 1} of {parts.length}</span>
        <progress
          className="class-progress"
          aria-label="Lesson progress"
          value={current + 1}
          max={parts.length}
        />
      </header>

      <div className="class-body">
        <nav className="class-parts" aria-label="Lesson parts">
          <p className="class-goal">
            <strong>Goal</strong> {stage.goal}
          </p>
          <ol>
            {parts.map((p, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-current={i === current ? 'step' : undefined}
                  onClick={() => goTo(i)}
                  className={i === current ? 'active' : ''}
                >
                  <span className="part-number">{i + 1}</span>
                  <span>{p.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <main className="class-main">
          <article>
            <h2 ref={headingRef} tabIndex={-1}>
              {part.title}
            </h2>

            {part.type === 'section' && (
              <>
                {part.paragraphs.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                <EditorTerminal
                  code={part.code}
                  label={`${part.title} example`}
                  output={part.output}
                />
                {challenge && (
                  <TryIt
                    key={`${number}-${current}`}
                    challenge={challenge}
                  />
                )}
              </>
            )}

            {part.type === 'exercise' && part.hasLesson && (
              <>
                <p className="task">{part.task}</p>
                {part.hints.length > 0 && (
                  <ul>
                    {part.hints.map((hint, hi) => (
                      <li key={hi}>{hint}</li>
                    ))}
                  </ul>
                )}
                {challenge && (
                  <TryIt
                    key={`${number}-${current}`}
                    challenge={challenge}
                  />
                )}
                <details className="solution">
                  <summary>Show solution</summary>
                  {part.solution && part.output && (
                    <EditorTerminal
                      code={part.solution}
                      label="Solution example"
                      output={part.output}
                    />
                  )}
                </details>
              </>
            )}

            {part.type === 'exercise' && !part.hasLesson && (
              <>
                <p className="task">{part.task}</p>
                <p className="notice">
                  The detailed lesson for this stage is not written yet.
                </p>
              </>
            )}
          </article>

          <div className="class-controls">
            {current > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() => goTo(current - 1)}
              >
                Previous
              </button>
            )}
            {!isLast ? (
              <button
                type="button"
                className="primary"
                onClick={() => goTo(current + 1)}
              >
                Next: {parts[current + 1].title}
              </button>
            ) : nextStage ? (
              <a className="primary" href={`#stage-${number + 1}`}>
                Next stage: {nextStage.title}
              </a>
            ) : (
              <a className="primary" href="#path">
                Back to learning path
              </a>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
