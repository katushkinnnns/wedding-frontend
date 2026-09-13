import { useEffect, useState } from 'react';

type UseTypewriterOptions = {
  speedMs?: number;
  startDelayMs?: number;
};

export const useTypewriter = (
  text: string,
  active: boolean,
  { speedMs = 42, startDelayMs = 200 }: UseTypewriterOptions = {},
) => {
  const [displayed, setDisplayed] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed('');
      setIsComplete(false);
      return;
    }

    if (speedMs <= 0) {
      setDisplayed(text);
      setIsComplete(true);
      return;
    }

    let cancelled = false;
    let startTimeoutId = 0;
    let intervalId = 0;
    let index = 0;

    startTimeoutId = window.setTimeout(() => {
      if (cancelled) return;

      index = 1;
      setDisplayed(text.slice(0, index));

      intervalId = window.setInterval(() => {
        if (cancelled) return;

        if (index >= text.length) {
          window.clearInterval(intervalId);
          setIsComplete(true);
          return;
        }

        index += 1;
        setDisplayed(text.slice(0, index));
      }, speedMs);
    }, startDelayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimeoutId);
      window.clearInterval(intervalId);
    };
  }, [active, text, speedMs, startDelayMs]);

  return { displayed, isComplete };
};
