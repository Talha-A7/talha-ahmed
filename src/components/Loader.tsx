"use client";

import { useEffect, useRef, useState } from "react";
import { hellos, subject } from "@/data/dossier";
import { pad2, prefersReducedMotion } from "@/lib/util";
import { useLahoreTime } from "./Clock";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>[]=+0123456789";
const LOGS: [number, string, boolean?][] = [
  [0, "› establishing secure channel…"],
  [0.3, `› decrypting personnel file ${subject.fileNo}…`],
  [0.65, "› verifying clearance level…"],
  [0.92, "› clearance confirmed.", true],
];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const rnd = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/** Intro: "hello" in many languages, decoded like an intercepted transmission. */
export default function Loader() {
  const time = useLahoreTime();
  const wordRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef(false);
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [granted, setGranted] = useState(false);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let alive = true;
    const el = wordRef.current!;

    const decode = (target: string, dur: number, whole?: boolean) =>
      new Promise<void>((res) => {
        const chars = [...target];
        const t0 = performance.now();
        let last = 0;
        el.classList.add("scr");
        const frame = (t: number) => {
          if (skipRef.current || !alive) return res();
          const p = Math.min(1, (t - t0) / dur);
          if (t - last > 40 || p === 1) {
            last = t;
            if (whole) el.textContent = p < 0.7 ? chars.map((c) => (c === " " ? " " : rnd())).join("") : target;
            else {
              const n = Math.floor(p * chars.length);
              el.textContent = chars.map((c, k) => (k < n || c === " " ? c : rnd())).join("");
            }
          }
          if (p < 1) requestAnimationFrame(frame);
          else {
            el.textContent = target;
            el.classList.remove("scr");
            res();
          }
        };
        requestAnimationFrame(frame);
      });

    const finish = async () => {
      if (!alive) return;
      setProgress(1);
      setGranted(true);
      await wait(skipRef.current ? 150 : 900);
      if (!alive) return;
      setOut(true);
      setTimeout(() => {
        document.documentElement.classList.remove("locked");
        document.body.classList.add("ready");
        window.dispatchEvent(new Event("dossier:ready"));
      }, 250);
      setTimeout(() => alive && setGone(true), 1500);
    };

    const run = async () => {
      if (prefersReducedMotion()) {
        el.textContent = hellos[0].word;
        return finish();
      }
      await wait(350);
      for (let i = 0; i < hellos.length && !skipRef.current && alive; i++) {
        const h = hellos[i];
        const slot = i === 0 ? 720 : Math.max(210, 560 - i * 32);
        setIdx(i);
        el.dir = h.rtl ? "rtl" : "ltr";
        setProgress(i / hellos.length);
        await decode(h.word, slot * 0.55, h.whole);
        if (!skipRef.current) await wait(slot * 0.45);
      }
      finish();
    };

    const skip = () => {
      skipRef.current = true;
    };
    window.addEventListener("keydown", skip, { once: true });
    run();
    return () => {
      alive = false;
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  const shownLogs = LOGS.filter(([at]) => progress >= at);

  return (
    <div
      id="loader"
      role="status"
      aria-label="Loading"
      className={`${granted ? "granted" : ""} ${out ? "out" : ""}`}
      onClick={() => (skipRef.current = true)}
    >
      <div className="l-top">
        <span>
          <span className="dot" />
          Secure terminal // {subject.fileNo}
        </span>
        <span>LHR {time}</span>
      </div>
      <div className="l-center">
        <div className="l-meta">
          <span>
            Transmission <b>{pad2(idx + 1)}</b> / {pad2(hellos.length)}
          </span>
          <span>
            Lang: <b>{hellos[idx].lang}</b>
          </span>
        </div>
        <div className="l-frame">
          <i />
          <i />
          <i />
          <i />
          {/* text is written imperatively by decode(); React owns no children here */}
          <div className="l-word" ref={wordRef} />
        </div>
        <div className="l-stamp">Access granted</div>
      </div>
      <div className="l-bottom">
        <div className="l-log">
          {shownLogs.map(([, text, ok]) => (
            <div key={text} className={ok ? "ok" : undefined}>
              {text}
            </div>
          ))}
        </div>
        <div className="l-prog">
          <div className="l-pct">{String(Math.round(progress * 100)).padStart(3, "0")}%</div>
          <div className="l-bar">
            <i style={{ transform: `scaleX(${progress})` }} />
          </div>
          <span className="l-skip">Click / any key to skip</span>
        </div>
      </div>
    </div>
  );
}
