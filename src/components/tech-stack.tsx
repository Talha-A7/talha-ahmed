"use client";

import { useMemo, useState } from "react";
import { FiCpu } from "react-icons/fi";
import { techStack, type Category } from "@/data/profile";
import { Reveal, SectionHeading, techIcons } from "./ui";

const filters: ("all" | Category)[] = ["all", "frontend", "mobile", "backend", "ai & tools"];

export function TechStack() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [selected, setSelected] = useState(techStack[0].name);

  const items = useMemo(
    () => (filter === "all" ? techStack : techStack.filter((t) => t.category === filter)),
    [filter],
  );
  const current = techStack.find((t) => t.name === selected) ?? techStack[0];

  return (
    <section id="stack" aria-labelledby="stack-heading" className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-20">
      <Reveal>
        <SectionHeading
          id="stack-heading"
          icon={<FiCpu className="h-4 w-4" />}
          lead="Tech"
          accent="Matrix"
          hint={
            <div className="flex flex-wrap items-center gap-3">
              <div className="no-scrollbar inline-flex max-w-full items-center overflow-x-auto rounded-full border border-white/[0.08] bg-[#121216] p-1">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] whitespace-nowrap uppercase tracking-wider transition-colors ${
                      filter === f ? "bg-zinc-100 font-semibold text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#121216] px-3.5 py-1.5 font-mono text-xs sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-semibold text-white">{current.name}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-400">{current.note}</span>
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6">
          {items.map((t) => {
            const Icon = techIcons[t.icon];
            const on = t.name === selected;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setSelected(t.name)}
                onMouseEnter={() => setSelected(t.name)}
                className={`group animate-fade-up relative flex flex-col items-center justify-center gap-2.5 rounded-2xl p-4 transition-all duration-200 sm:p-5 ${
                  on
                    ? "-translate-y-1 border border-emerald-400/50 bg-[#19191f] text-white shadow-[0_14px_30px_-10px_rgba(52,211,153,0.22)]"
                    : "border border-white/[0.06] bg-[#121216]/75 text-zinc-400 hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
                }`}
              >
                <span className={`transition-transform duration-200 group-hover:scale-110 ${on ? "text-emerald-300" : "text-zinc-300"}`}>
                  {Icon && <Icon className="h-6 w-6 sm:h-7 sm:w-7" />}
                </span>
                <span className="max-w-full truncate font-mono text-[11px] sm:text-xs">{t.name}</span>
              </button>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
