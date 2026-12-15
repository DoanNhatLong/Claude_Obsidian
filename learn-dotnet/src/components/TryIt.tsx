import { useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { checkCode } from "../checkCode";
import type { Challenge, CheckResult } from "../checkCode";
import "../tryit.css";

export default function TryIt({
  challenge,
}: {
  challenge: Challenge;
}) {
  const titleId = useId();
  const promptId = useId();

  const [code, setCode] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = checkCode(code, challenge);
    setResult(res);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      (e.currentTarget.form as HTMLFormElement | null)?.requestSubmit();
    }
  };

  const handleChange = (e: FormEvent<HTMLTextAreaElement>) => {
    setCode(e.currentTarget.value);
    setResult(null);
  };

  return (
    <section className="try-it" aria-labelledby={titleId}>
      <h3 id={titleId}>Try it</h3>
      <p id={promptId} className="try-prompt">
        {challenge.prompt}
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          className="try-input"
          aria-label="Your C# code"
          aria-describedby={promptId}
          rows={4}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          placeholder="Type your code here"
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <div className="try-actions">
          <button type="submit" className="try-run">
            Run
          </button>
          <span className="try-key">Ctrl + Enter</span>
        </div>
      </form>

      <div className="try-result" role="status">
        {result && result.ok ? (
          <>
            <p className="try-ok">Success! Your code is correct.</p>
            <pre className="try-output">{result.output ?? ""}</pre>
          </>
        ) : result && !result.ok ? (
          <p className="try-fail">{result.hint ?? "Incorrect code."}</p>
        ) : null}
      </div>
    </section>
  );
}
