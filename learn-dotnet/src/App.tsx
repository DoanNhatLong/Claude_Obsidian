import { useEffect, useState } from 'react';
import HomePage from './components/HomePage';
import StagePage from './components/StagePage';
import { stages } from './content';
import './stages.css';

function getStageNumber(hash: string): number | null {
  const match = /^#stage-(\d+)$/.exec(hash);
  if (!match) return null;
  const n = Number(match[1]);
  return Number.isInteger(n) && n >= 1 && n <= stages.length ? n : null;
}

export default function App() {
  const [hash, setHash] = useState<string>(window.location.hash);

  // Listen for hash changes
  useEffect(() => {
    const handler = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  // React to hash updates
  useEffect(() => {
    const stageNum = getStageNumber(hash);
    if (stageNum !== null) {
      window.scrollTo(0, 0);
    } else if (hash) {
      const elementId = hash.slice(1);
      document.getElementById(elementId)?.scrollIntoView();
    }
  }, [hash]);

  const stageNum = getStageNumber(hash);
  return stageNum !== null ? (
    <StagePage key={stageNum} number={stageNum} />
  ) : (
    <HomePage />
  );
}
