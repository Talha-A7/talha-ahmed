"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FiArrowDownRight, FiFileText } from "react-icons/fi";
import { SiNextdotjs, SiSupabase } from "react-icons/si";
import { TbBrandOpenai, TbBrandReactNative } from "react-icons/tb";
import { profile } from "@/data/profile";

const chips = [
  { label: "Next.js", Icon: SiNextdotjs, pos: "top-[10%] -left-6 md:-left-20", anim: "animate-float" },
  { label: "React Native", Icon: TbBrandReactNative, pos: "top-[18%] -right-4 md:-right-20", anim: "animate-float-delayed" },
  { label: "Supabase", Icon: SiSupabase, pos: "bottom-[28%] -left-8 md:-left-24", anim: "animate-float-delayed" },
  { label: "AI APIs", Icon: TbBrandOpenai, pos: "bottom-[22%] -right-6 md:-right-16", anim: "animate-float" },
];

const photoMask = [
  "radial-gradient(ellipse 85% 95% at 50% 35%, black 72%, transparent 100%)",
  "linear-gradient(to bottom, black 68%, transparent 98%)",
].join(", ");

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  // Mouse parallax: name drifts one way, photo + chips the other.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(pointer: coarse)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        if (glowRef.current) {
          glowRef.current.style.opacity = "1";
          glowRef.current.style.transform = `translate(${e.clientX - r.left - 280}px, ${e.clientY - r.top - 280}px)`;
        }
        if (nameRef.current) nameRef.current.style.transform = `translate(${x * -30}px, ${y * -16}px)`;
        if (photoRef.current) photoRef.current.style.transform = `translate(${x * 14}px, ${y * 10}px)`;
        if (chipsRef.current) chipsRef.current.style.transform = `translate(${x * 26}px, ${y * 18}px)`;
      });
    };
    const onLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = "0";
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pt-20 pb-28 sm:px-8 sm:pt-24 sm:pb-32"
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-0 hidden h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-300 lg:block"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(52,211,153,0.07) 42%, transparent 72%)",
        }}
      />

      {/* Giant name behind the portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden pb-16"
      >
        <div ref={nameRef} className="flex flex-col items-center transition-transform duration-300 ease-out">
          <span className="font-display text-[22vw] leading-[0.84] font-extrabold tracking-[-0.05em] whitespace-nowrap text-white/[0.06] uppercase sm:text-[18vw] lg:text-[15rem]">
            {profile.firstName}
          </span>
          <span className="text-outline-hero font-display text-[22vw] leading-[0.84] font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase sm:text-[18vw] lg:text-[15rem]">
            {profile.lastName}
          </span>
        </div>
      </div>

      {/* Portrait */}
      <div className="intro relative z-20 my-2 flex flex-1 items-center justify-center">
        <div className="relative flex w-full max-w-[460px] items-center justify-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-4 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.08), rgba(52,211,153,0.14) 48%, transparent 74%)",
            }}
          />
          <div
            aria-hidden
            className="animate-spin-slow pointer-events-none absolute h-[260px] w-[260px] rounded-full border border-dashed border-emerald-400/20 sm:h-[380px] sm:w-[380px]"
          />
          <div
            ref={photoRef}
            className="relative mt-4 aspect-[4/5] h-[340px] transition-transform duration-200 ease-out sm:mt-8 sm:h-[400px] md:h-[440px] lg:h-[460px]"
            style={{
              // Bust fades out toward the shoulders and the bottom, like a cut-out over the name.
              maskImage: photoMask,
              WebkitMaskImage: photoMask,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src="/talha-portrait.png"
              alt={`${profile.name}, ${profile.role}`}
              fill
              priority
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 370px"
              className="object-contain object-bottom"
            />
          </div>

          <div
            ref={chipsRef}
            className="pointer-events-none absolute inset-0 hidden transition-transform duration-200 ease-out sm:block"
          >
            {chips.map(({ label, Icon, pos, anim }) => (
              <div
                key={label}
                className={`${anim} ${pos} absolute flex items-center gap-2 rounded-2xl border border-white/12 bg-[#121216]/90 px-3.5 py-2 shadow-xl backdrop-blur-md`}
              >
                <Icon className="h-3.5 w-3.5 text-emerald-300" />
                <span className="font-mono text-xs text-zinc-200">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="intro relative z-30 mx-auto flex w-full max-w-6xl flex-col justify-between gap-5 pt-2 sm:flex-row sm:items-end [animation-delay:250ms]">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-emerald-300 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {profile.status}
          </div>
          <h1 className="font-display text-3xl leading-none font-extrabold tracking-tight text-white md:text-4xl">
            Full Stack <span className="text-gradient">Developer.</span>
          </h1>
          <p className="font-mono text-xs text-zinc-400 sm:text-sm">{profile.tagline}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3.5">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_10px_28px_-6px_rgba(255,255,255,0.28)] transition-all hover:bg-white"
          >
            See Work
            <FiArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121216]/85 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            <FiFileText className="h-4 w-4" /> CV
          </a>
        </div>
      </div>
    </section>
  );
}
