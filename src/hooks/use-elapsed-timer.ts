"use client";

import { useEffect, useRef, useState } from "react";

export function useElapsedTimer(active: boolean, totalMs: number) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) {
      setElapsedMs(0);
      startRef.current = null;
      return;
    }

    startRef.current = Date.now();
    const interval = setInterval(() => {
      setElapsedMs(Date.now() - (startRef.current ?? Date.now()));
    }, 100);

    return () => clearInterval(interval);
  }, [active]);

  return {
    elapsedMs: Math.min(elapsedMs, totalMs),
    complete: active && elapsedMs >= totalMs,
  };
}
