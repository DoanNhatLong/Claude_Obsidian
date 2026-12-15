import { useState, useEffect, useRef } from "react";

type CodeBlockProps = {
  code: string;
  label: string;
};

export default function CodeBlock({ code, label }: CodeBlockProps) {
  const [buttonText, setButtonText] = useState("Copy");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = async () => {
    // Clear any existing timer so the label reset timing restarts
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    try {
      await navigator.clipboard.writeText(code);
      setButtonText("Copied!");
    } catch {
      setButtonText("Failed");
    } finally {
      timerRef.current = setTimeout(() => setButtonText("Copy"), 2000);
    }
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="code-block">
      <div className="code-bar">
        <button
          type="button"
          className="copy-btn"
          aria-label={"Copy " + label}
          onClick={handleCopy}
        >
          {buttonText}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
