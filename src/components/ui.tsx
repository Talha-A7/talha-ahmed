"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  SiBluetooth, SiFigma, SiFirebase, SiGit, SiGooglegemini, SiGraphql, SiJavascript, SiJira,
  SiKotlin, SiMapbox, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiReact, SiRedux,
  SiRevenuecat, SiSupabase, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { TbBrandOpenai, TbBrandReactNative } from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import type { IconType } from "react-icons";

export const techIcons: Record<string, IconType> = {
  nextjs: SiNextdotjs, react: SiReact, typescript: SiTypescript, javascript: SiJavascript,
  redux: SiRedux, tailwind: SiTailwindcss, reactnative: TbBrandReactNative, kotlin: SiKotlin,
  bluetooth: SiBluetooth, mapbox: SiMapbox, revenuecat: SiRevenuecat, firebase: SiFirebase,
  node: SiNodedotjs, supabase: SiSupabase, postgres: SiPostgresql, aws: FaAws, graphql: SiGraphql,
  openai: TbBrandOpenai, gemini: SiGooglegemini, git: SiGit, figma: SiFigma, postman: SiPostman,
  jira: SiJira,
};

/** Fades + lifts its children in when they scroll into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  icon, lead, accent, hint, id,
}: { icon: ReactNode; lead: string; accent: string; hint?: ReactNode; id: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
          {icon}
        </span>
        <h2 id={id} className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {lead} <span className="text-gradient">{accent}</span>
        </h2>
      </div>
      {hint}
    </div>
  );
}

/** One listener that feeds the cursor position to every .spotlight card. */
export function Spotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - r.left}px`);
      target.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/** Live clock for Lahore. Rendered only after mount so prerendering stays static. */
export function LahoreClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className={className}>{time ?? "--:--:--"}</span>;
}
