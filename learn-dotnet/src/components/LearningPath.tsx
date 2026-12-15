import { useState, useEffect } from 'react';
import { stages } from '../content';

export default function LearningPath() {
  const STORAGE_KEY = 'learn-dotnet-progress';

  const [done, setDone] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          Array.isArray(parsed) &&
          parsed.length === stages.length &&
          parsed.every((v) => typeof v === 'boolean')
        ) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return stages.map(() => false);
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // ignore
    }
  }, [done]);

  const doneCount = done.filter(Boolean).length;
  const total = stages.length;

  const toggle = (index: number) => {
    setDone((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <>
      <div className="progress">
        <div>
          <span>Progress</span>
          <span>{doneCount} of {total} done</span>
        </div>
        <progress
          aria-label="Learning progress"
          value={doneCount}
          max={total}
        />
      </div>
      <ol className="stages">
        {stages.map((stage, index) => (
          <li key={index} className="stage">
            <div className="stage-header">
              <span className="stage-number">{index + 1}.</span>
              <h3>
                <a className="stage-link" href={"#stage-" + (index + 1)}>
                  {stage.title}
                </a>
              </h3>
              <label>
                <input
                  type="checkbox"
                  checked={done[index]}
                  onChange={() => toggle(index)}
                  aria-label={`Mark ${stage.title} as done`}
                />
                Mark as done
              </label>
            </div>
            <p>
              <strong>Goal:</strong> {stage.goal}
            </p>
            <p>
              <strong>Topics:</strong> {stage.topics}
            </p>
            <p>
              <strong>Exercise:</strong> {stage.exercise}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
