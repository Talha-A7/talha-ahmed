"use client";

import { useEffect, useState } from "react";

const greetings = [
  { text: "Hello", lang: "en" },
  { text: "Merhaba", lang: "tr" },
  { text: "Hola", lang: "es" },
  { text: "Bonjour", lang: "fr" },
  { text: "Ciao", lang: "it" },
  { text: "Olá", lang: "pt" },
  { text: "Hallo", lang: "de" },
  { text: "مرحبا", lang: "ar", dir: "rtl" },
  { text: "नमस्ते", lang: "hi" },
  { text: "こんにちは", lang: "ja" },
  { text: "你好", lang: "zh" },
  { text: "안녕하세요", lang: "ko" },
  { text: "Привет", lang: "ru" },
  { text: "السلام علیکم", lang: "ur", dir: "rtl" },
] as const;

const FIRST_MS = 900;
const STEP_MS = 170;
const EXIT_MS = 900;

export function Loader() {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = reduce ? 600 : FIRST_MS;

    if (!reduce) {
      for (let i = 1; i < greetings.length; i++) {
        timers.push(setTimeout(() => setIndex(i), t));
        t += STEP_MS;
      }
      t += 250;
    }

    timers.push(
      setTimeout(() => {
        setExiting(true);
        root.dataset.ready = "1";
      }, t),
    );
    timers.push(
      setTimeout(() => {
        setGone(true);
        root.style.overflow = "";
      }, t + EXIT_MS),
    );

    return () => {
      timers.forEach(clearTimeout);
      root.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  const g = greetings[index];
  const progress = ((index + 1) / greetings.length) * 100;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`site-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#050506] transition-[transform,border-radius] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full rounded-b-[50%_12vh]" : "translate-y-0 rounded-b-none"
      }`}
      style={{ transitionDuration: `${EXIT_MS}ms` }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(52,211,153,0.12), transparent 45%)",
        }}
      />

      <div
        className={`relative flex items-center gap-4 transition-opacity duration-300 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
        </span>
        <p
          key={index}
          lang={g.lang}
          dir={"dir" in g ? g.dir : "ltr"}
          className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl animate-[fade-up_0.25s_ease-out_both]"
        >
          {g.text}
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 w-48 -translate-x-1/2">
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-emerald-400 transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          Talha Ahmed
        </p>
      </div>
    </div>
  );
}
