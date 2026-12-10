"use client";

import { useCallback, useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub, FiMapPin } from "react-icons/fi";
import { profile } from "@/data/profile";
import { ConnectModal } from "./connect-modal";

const links = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const closeConnect = useCallback(() => setConnectOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.06] bg-[#09090b]/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#hero" className="group flex items-center gap-2.5" aria-label="Back to top">
          <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className="h-8 w-8 rounded-lg ring-1 ring-white/10 transition-shadow group-hover:ring-emerald-400/50"
          >
            <rect width="64" height="64" rx="14" fill="#121216" />
            <text
              x="31"
              y="45"
              textAnchor="middle"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontStyle="italic"
              fontSize="38"
              fill="#f4f4f5"
            >
              t
            </text>
            <circle cx="45" cy="42" r="4.5" fill="#34d399" />
          </svg>
          <span className="font-display text-sm font-extrabold tracking-wide text-white">
            Talha <span className="text-emerald-400">Ahmed</span>
          </span>
        </a>

        <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 lg:inline-flex">
          <FiMapPin className="h-3 w-3" /> {profile.city}, PK
        </span>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-full border border-white/10 p-2 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <FiGithub className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setConnectOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={connectOpen}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121216]/80 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-emerald-400/50"
          >
            Connect <FiArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <ConnectModal open={connectOpen} onClose={closeConnect} />
    </header>
  );
}
