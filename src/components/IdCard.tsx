"use client";

import Image from "next/image";
import { useRef } from "react";
import { subject } from "@/data/dossier";
import { fingerprintPath, prefersReducedMotion } from "@/lib/util";

const FP = fingerprintPath();
const CHART_LINES = Array.from({ length: 9 }, (_, i) => 12 + i * 16);
const TICKS = Array.from({ length: 18 }, (_, k) => ({ y: 12 + k * 8, long: k % 2 === 0 }));
const HEIGHTS: [number, string][] = [[12, "6′3"], [44, "5′9"], [76, "5′3"], [108, "4′9"]];

/** Paper-clipped ID card with a booking-style file photo; tilts toward the cursor. */
export default function IdCard() {
  const card = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!card.current || prefersReducedMotion() || !matchMedia("(hover:hover)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `perspective(900px) rotate(1deg) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  };
  const leave = () => card.current && (card.current.style.transform = "");

  return (
    <div className="idcard-wrap" onMouseMove={move} onMouseLeave={leave}>
      <div className="idcard" ref={card}>
        <svg className="clip" viewBox="0 0 26 70" fill="none" aria-hidden="true">
          <path d="M8 62V12a5 5 0 0 1 10 0v44a8 8 0 0 1-16 0V16" stroke="#8a8a86" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M8 62V12a5 5 0 0 1 10 0v44a8 8 0 0 1-16 0V16" stroke="#d6d6d2" strokeWidth="1" strokeLinecap="round" transform="translate(-.6 -.6)" />
        </svg>
        <div className="idcard-head">
          <span>Identification</span>
          <span>No. {subject.fileNo.split("-")[1]}</span>
        </div>
        <div className="idcard-body">
          <div className="photo">
            <div className="chart" aria-hidden="true">
              <svg viewBox="0 0 120 160" preserveAspectRatio="none">
                <g stroke="rgba(20,18,14,.32)" strokeWidth=".5">
                  {CHART_LINES.map((y) => (
                    <line key={y} x1="0" y1={y} x2="120" y2={y} />
                  ))}
                </g>
              </svg>
            </div>
            <Image src={subject.photo} alt={`${subject.name} — file photo`} width={800} height={800} priority sizes="160px" />
            <svg className="ruler" viewBox="0 0 120 160" aria-hidden="true">
              <g stroke="rgba(245,240,228,.75)" strokeWidth=".6">
                {TICKS.map(({ y, long }) => (
                  <g key={y}>
                    <line x1="0" y1={y} x2={long ? 9 : 5} y2={y} />
                    <line x1="120" y1={y} x2={long ? 111 : 115} y2={y} />
                  </g>
                ))}
              </g>
              <g fill="rgba(245,240,228,.85)" fontFamily="IBM Plex Mono, monospace" fontSize="4.6">
                {HEIGHTS.map(([y, t]) => (
                  <text key={y} x="11" y={y + 2.2}>
                    {t}
                  </text>
                ))}
              </g>
            </svg>
            <div className="placard">
              <b>{subject.name.toUpperCase()}</b>
              <span>{subject.fileNo} · LHR · 2026</span>
            </div>
            <span className="corner">FIG. 01</span>
          </div>
          <dl className="idmeta">
            <div><dt>Name</dt><dd>{subject.name}</dd></div>
            <div><dt>Field</dt><dd>Web · Mobile · AI</dd></div>
            <div><dt>Primary tools</dt><dd>React, Next.js, React Native</dd></div>
            <div><dt>Signature</dt><dd className="sig">{subject.first}</dd></div>
          </dl>
        </div>
        <svg className="finger" viewBox="0 0 60 76" aria-hidden="true">
          <path d={FP} fill="none" stroke="#3b342a" strokeWidth=".9" strokeLinecap="round" strokeDasharray="6 1.5 9 2" />
        </svg>
      </div>
    </div>
  );
}
