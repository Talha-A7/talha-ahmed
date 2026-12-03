"use client";

import { useEffect, useState } from "react";
import { onReady, pad2, prefersReducedMotion } from "@/lib/util";

export default function Counter({ value, suffix = "", delay = 1400 }: { value: number; suffix?: string; delay?: number }) {
  const [shown, setShown] = useState("00");

  useEffect(() => {
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const off = onReady(() => {
      if (prefersReducedMotion()) return setShown(pad2(value) + suffix);
      timer = setTimeout(() => {
        const t0 = performance.now();
        const f = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          const e = 1 - Math.pow(2, -10 * p);
          setShown(pad2(Math.round(value * e)) + (p === 1 ? suffix : ""));
          if (p < 1) raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      }, delay);
    });
    return () => {
      off();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [value, suffix, delay]);

  return <b>{shown}</b>;
}
