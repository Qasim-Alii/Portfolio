"use client";

import { useEffect, useMemo, useState } from "react";

import { useReducedMotion } from "@/lib/hooks";

/** Reveals text word by word, like a streaming LLM response. */
export function StreamText({
  text,
  speed = 40,
  start = true,
  className,
  onDone,
}: {
  text: string;
  speed?: number;
  start?: boolean;
  className?: string;
  onDone?: () => void;
}) {
  const reduce = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(words.length);
      return;
    }
    if (!start) {
      setCount(0);
      return;
    }
    setCount(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= words.length) {
        window.clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, start, reduce, speed]);

  const done = count >= words.length;
  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.slice(0, count).join(" ")}
        {!done && start && <span className="caret" />}
      </span>
    </p>
  );
}
