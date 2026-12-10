"use client";

import { useState } from "react";
import { FiBookOpen, FiClock, FiTerminal, FiUser } from "react-icons/fi";
import { education, profile } from "@/data/profile";
import { LahoreClock, Reveal, SectionHeading } from "./ui";

type Row = { k: string; v: string; hi?: boolean };

const commands: { cmd: string; rows: Row[] }[] = [
  {
    cmd: "whoami",
    rows: [
      { k: "name", v: profile.name },
      { k: "role", v: profile.role, hi: true },
      { k: "degree", v: profile.degree },
      { k: "base", v: `${profile.city}, ${profile.country}` },
    ],
  },
  {
    cmd: "stack --core",
    rows: [
      { k: "web", v: "Next.js · React · TypeScript · Tailwind", hi: true },
      { k: "mobile", v: "React Native (CLI) · Kotlin native modules" },
      { k: "backend", v: "Node.js · Supabase · Firebase · AppSync" },
      { k: "ai", v: "OpenAI API · Google Gemini API" },
    ],
  },
  {
    cmd: "craft --priorities",
    rows: [
      { k: "01", v: "Own the full lifecycle, from idea to deploy", hi: true },
      { k: "02", v: "Reusable components, not one-off styling" },
      { k: "03", v: "Predictable state and layered error handling" },
      { k: "04", v: "Turn unclear requirements into shipped features" },
    ],
  },
  {
    cmd: "status",
    rows: [
      { k: "current", v: "Full Stack Developer @ TectSoft", hi: true },
      { k: "experience", v: `${profile.experience} in production` },
      { k: "biggest app", v: "FollowBuddy · 400K+ downloads" },
      { k: "open to", v: "Full-time roles · Product builds" },
    ],
  },
];

const stats = [
  { n: "2+", l: "Years shipping" },
  { n: "400K+", l: "App downloads" },
  { n: "4", l: "Products shipped" },
];

export function About() {
  const [active, setActive] = useState(0);
  const current = commands[active];

  return (
    <section id="about" aria-labelledby="about-heading" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <Reveal>
        <SectionHeading
          id="about-heading"
          icon={<FiUser className="h-4 w-4" />}
          lead="Interactive"
          accent="Profile"
          hint={<span className="hidden font-mono text-xs text-zinc-400 sm:inline-block">Click commands to inspect</span>}
        />

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Terminal */}
          <div className="surface-card spotlight flex flex-col overflow-hidden rounded-3xl lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#18181e] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                <span className="ml-2 font-mono text-[11px] text-zinc-400">talha@lahore — zsh</span>
              </div>
              <FiTerminal className="h-4 w-4 text-zinc-500" />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-300 sm:text-sm">
                  <span className="text-emerald-400">❯</span>
                  <span>$ {current.cmd}</span>
                  <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400/80" />
                </div>
                <div key={active} className="animate-fade-up space-y-3 pt-2">
                  {current.rows.map((r) => (
                    <div
                      key={r.k}
                      className="flex flex-col gap-1 border-l-2 border-white/10 pl-3.5 font-mono text-xs transition-colors hover:border-emerald-400/60 sm:flex-row sm:items-center sm:gap-4 sm:text-sm"
                    >
                      <span className="w-28 shrink-0 text-zinc-500">{r.k}</span>
                      <span className={r.hi ? "font-semibold text-emerald-300" : "text-zinc-200"}>{r.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                {commands.map((c, i) => (
                  <button
                    key={c.cmd}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors sm:text-xs ${
                      i === active
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                        : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    $ {c.cmd}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Side cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="surface-card spotlight rounded-3xl p-6">
              <p className="text-sm leading-relaxed text-zinc-300">{profile.summary}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                {stats.map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-2xl font-extrabold text-white">{s.n}</p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card spotlight flex items-center justify-between gap-4 rounded-3xl p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">Live signal</p>
                  <p className="text-sm font-semibold text-white">Open to work</p>
                </div>
              </div>
              <div className="text-right">
                <p className="flex items-center justify-end gap-1.5 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  <FiClock className="h-3 w-3" /> Lahore · PKT
                </p>
                <LahoreClock className="font-mono text-sm text-emerald-300 tabular-nums" />
              </div>
            </div>

            <div className="surface-card spotlight flex-1 rounded-3xl p-5">
              <p className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                <FiBookOpen className="h-3 w-3" /> Education
              </p>
              <ul className="space-y-3">
                {education.map((e) => (
                  <li key={e.title} className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{e.title}</p>
                      <p className="text-xs text-zinc-400">{e.school}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500">{e.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
