"use client";

import { useState } from "react";
import { FiArrowRight, FiLayers, FiLock, FiMonitor, FiSmartphone, FiTrendingUp } from "react-icons/fi";
import { projects, type Project } from "@/data/profile";
import { Reveal, SectionHeading } from "./ui";

function Preview({ p }: { p: Project }) {
  const glow = { background: `radial-gradient(circle at 50% 30%, ${p.accent}40, transparent 65%)` };

  if (p.platform === "mobile") {
    return (
      <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0c0c0f] sm:h-72">
        <div aria-hidden className="absolute inset-0" style={glow} />
        <div className="relative h-[240px] w-[124px] rounded-[26px] border-4 border-zinc-800 bg-[#09090b] p-2 shadow-2xl sm:h-[270px] sm:w-[136px] animate-float">
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-zinc-800" />
          <div className="mb-3 h-16 rounded-xl" style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accent}55)` }} />
          <p className="font-display text-[11px] font-extrabold text-white">{p.title}</p>
          <div className="mt-2 space-y-1.5">
            {[90, 70, 80, 55].map((w) => (
              <div key={w} className="h-1.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <div className="h-8 rounded-lg bg-white/[0.06]" />
            <div className="h-8 rounded-lg" style={{ background: `${p.accent}33` }} />
          </div>
        </div>
        <div className="relative -ml-6 mt-16 hidden h-[200px] w-[104px] rounded-[22px] border-4 border-zinc-800/80 bg-[#09090b]/90 p-2 sm:block animate-float-delayed">
          <div className="mb-2 h-1 w-8 rounded-full bg-zinc-800 mx-auto" />
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="mb-2 flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-full" style={{ background: k === 1 ? p.accent : "rgba(255,255,255,0.1)" }} />
              <span className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0c0c0f] p-6 sm:h-72">
      <div aria-hidden className="absolute inset-0" style={glow} />
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#09090b] shadow-2xl animate-float">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-[#18181e] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
          <span className="ml-3 h-3 flex-1 rounded bg-white/[0.05]" />
        </div>
        <div className="grid grid-cols-[70px_1fr] gap-3 p-3">
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((k) => (
              <div key={k} className="h-2 rounded-full" style={{ background: k === 2 ? `${p.accent}88` : "rgba(255,255,255,0.08)" }} />
            ))}
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-white">{p.title}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((k) => (
                <div key={k} className="h-10 rounded-lg" style={{ background: k === 0 ? `${p.accent}40` : "rgba(255,255,255,0.05)" }} />
              ))}
            </div>
            <div className="mt-2 flex h-16 items-end gap-1.5 rounded-lg bg-white/[0.03] p-2">
              {[30, 55, 40, 70, 50, 85, 65].map((h, k) => (
                <span key={k} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${p.accent}${k === 5 ? "" : "66"}` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <Reveal>
        <SectionHeading
          id="projects-heading"
          icon={<FiLayers className="h-4 w-4" />}
          lead="Selected"
          accent="Work"
          hint={<span className="hidden font-mono text-xs text-zinc-400 sm:inline-block">Interactive showcase</span>}
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {projects.map((proj, i) => {
              const on = i === active;
              const PIcon = proj.platform === "mobile" ? FiSmartphone : FiMonitor;
              return (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`group spotlight rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                    on
                      ? "border-emerald-400/50 bg-[#16161b] shadow-[0_14px_32px_-12px_rgba(52,211,153,0.2)]"
                      : "border-white/[0.06] bg-[#121216]/50 hover:translate-x-1 hover:border-white/15 hover:bg-[#16161b]/70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          on ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300" : "border-white/[0.06] bg-white/[0.04] text-zinc-400 group-hover:text-zinc-200"
                        }`}
                      >
                        <PIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-emerald-400">{String(i + 1).padStart(2, "0")}</span>
                          <h3 className="font-display text-base font-bold text-white sm:text-lg">{proj.title}</h3>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-400">{proj.kind}</p>
                      </div>
                    </div>
                    <FiArrowRight className={`mt-2 h-4 w-4 shrink-0 transition-all ${on ? "text-emerald-300" : "text-zinc-600 group-hover:translate-x-0.5 group-hover:text-zinc-300"}`} />
                  </div>
                  <p className="mt-3 text-xs leading-snug text-zinc-400 sm:text-sm">{proj.short}</p>
                </button>
              );
            })}
          </div>

          <article key={active} className="surface-card spotlight animate-fade-up rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-7">
            <Preview p={p} />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold text-white">{p.title}</h3>
              <div className="flex items-center gap-2">
                {p.metric && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                    <FiTrendingUp className="h-3 w-3" /> {p.metric}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-400">
                  <FiLock className="h-3 w-3" /> Client work
                </span>
              </div>
            </div>
            <p className="mt-1 font-mono text-xs text-zinc-500">{p.kind}</p>
            <div className="mt-4 space-y-3">
              {p.description.map((d) => (
                <p key={d} className="text-sm leading-relaxed text-zinc-300">{d}</p>
              ))}
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
