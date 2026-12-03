"use client";

import { useEffect, useState } from "react";
import { onReady, prefersReducedMotion } from "@/lib/util";

export default function Typewriter({ text, delay = 1500 }: { text: string; delay?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const off = onReady(() => {
      if (prefersReducedMotion()) return setN(text.length);
      let i = 0;
      const step = () => {
        i++;
        setN(i);
        if (i < text.length) {
          const prev = text[i - 1];
          timer = setTimeout(step, prev === "." || prev === "—" ? 260 : 22 + Math.random() * 38);
        }
      };
      timer = setTimeout(step, delay);
    });
    return () => {
      off();
      clearTimeout(timer);
    };
  }, [text, delay]);

  return (
    <p className="typed" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className="caret" aria-hidden="true" />
    </p>
  );
}
