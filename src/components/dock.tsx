"use client";

import { useEffect, useState } from "react";
import { FiArrowUp, FiBriefcase, FiCpu, FiFileText, FiLayers, FiMail, FiTerminal } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";

const items = [
  { href: "#hero", label: "Top", Icon: FiArrowUp, id: "hero" },
  { href: "#about", label: "Terminal", Icon: FiTerminal, id: "about" },
  { href: "#stack", label: "Stack", Icon: FiCpu, id: "stack" },
  { href: "#experience", label: "Experience", Icon: FiBriefcase, id: "experience" },
  { href: "#projects", label: "Work", Icon: FiLayers, id: "projects" },
  { href: "#contact", label: "Contact", Icon: FiMail, id: "contact" },
];

/** Floating command dock at the bottom of the screen with scroll-spy. */
export function Dock() {
  const [current, setCurrent] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const t = setTimeout(() => setVisible(true), 600);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  const link =
    "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:-translate-y-1";

  return (
    <nav
      aria-label="Quick navigation"
      className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#121216]/80 p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {items.map(({ href, label, Icon, id }) => {
          const on = current === id;
          return (
            <a
              key={id}
              href={href}
              aria-label={label}
              aria-current={on ? "true" : undefined}
              className={`${link} ${on ? "bg-emerald-500/15 text-emerald-300" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`}
            >
              <Icon className="h-4 w-4" />
              <span className="pointer-events-none absolute -top-9 rounded-md border border-white/10 bg-[#19191f] px-2 py-1 font-mono text-[10px] whitespace-nowrap text-zinc-200 opacity-0 transition-opacity group-hover:opacity-100">
                {label}
              </span>
            </a>
          );
        })}
        <span className="mx-1 h-6 w-px bg-white/10" />
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="Resume" className={`${link} text-zinc-400 hover:bg-white/5 hover:text-white`}>
          <FiFileText className="h-4 w-4" />
          <span className="pointer-events-none absolute -top-9 rounded-md border border-white/10 bg-[#19191f] px-2 py-1 font-mono text-[10px] text-zinc-200 opacity-0 transition-opacity group-hover:opacity-100">Resume</span>
        </a>
        <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={`${link} text-zinc-400 hover:bg-white/5 hover:text-emerald-400`}>
          <FaWhatsapp className="h-4 w-4" />
          <span className="pointer-events-none absolute -top-9 rounded-md border border-white/10 bg-[#19191f] px-2 py-1 font-mono text-[10px] text-zinc-200 opacity-0 transition-opacity group-hover:opacity-100">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
