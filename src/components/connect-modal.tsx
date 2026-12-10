"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiArrowUpRight, FiCheck, FiCopy, FiFileText, FiGithub, FiLinkedin, FiMail, FiMessageSquare, FiX,
} from "react-icons/fi";
import { profile } from "@/data/profile";
import { LahoreClock } from "./ui";

function Row({
  href, icon, label, value, external = true, accent = false,
}: { href: string; icon: ReactNode; label: string; value: string; external?: boolean; accent?: boolean }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-all hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-white/[0.05]"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
          accent ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300" : "border-white/10 bg-[#09090b] text-zinc-300 group-hover:text-white"
        }`}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">{label}</span>
        <span className="block truncate text-sm font-medium text-zinc-100">{value}</span>
      </span>
      <FiArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
    </a>
  );
}

export function ConnectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Mount as soon as it opens; stay mounted through the exit animation.
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const hide = requestAnimationFrame(() => setVisible(false));
    const t = setTimeout(() => setMounted(false), 250);
    return () => {
      cancelAnimationFrame(hide);
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open, onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const goToForm = () => {
    onClose();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 260);
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-250 ${visible ? "opacity-100" : "opacity-0"}`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-title"
        className={`surface-card relative w-full max-w-md overflow-hidden rounded-3xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.97] opacity-0"
        }`}
      >
        <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative flex items-start justify-between gap-4 p-6 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-emerald-500/25 to-[#121216]">
              <Image src="/talha-portrait.png" alt="" fill sizes="56px" className="origin-[50%_8%] scale-[2.6] object-cover object-top" />
            </div>
            <div>
              <h2 id="connect-title" className="font-display text-xl font-extrabold text-white">
                Let&apos;s <span className="text-gradient">connect</span>
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {profile.status}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl border border-white/10 p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div className="relative space-y-2.5 px-6">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <Row href={`mailto:${profile.email}`} external={false} icon={<FiMail className="h-4 w-4" />} label="Email" value={profile.email} accent />
            </div>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="flex h-[70px] w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-white"
            >
              {copied ? <FiCheck className="h-4 w-4 text-emerald-300" /> : <FiCopy className="h-4 w-4" />}
            </button>
          </div>
          <Row href={profile.whatsapp} icon={<FaWhatsapp className="h-4 w-4" />} label="WhatsApp" value={profile.phoneDisplay} />
          <Row href={profile.linkedin} icon={<FiLinkedin className="h-4 w-4" />} label="LinkedIn" value="Talha Ahmed" />
          <Row href={profile.github} icon={<FiGithub className="h-4 w-4" />} label="GitHub" value={profile.github.replace("https://", "")} />
          <Row href={profile.resume} icon={<FiFileText className="h-4 w-4" />} label="Resume" value="Talha_Ahmed_Resume.pdf" />
        </div>

        <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] bg-[#0c0c0f]/60 px-6 py-4">
          <p className="font-mono text-[11px] text-zinc-500">
            Lahore · <LahoreClock className="text-zinc-300 tabular-nums" /> PKT
          </p>
          <button
            type="button"
            onClick={goToForm}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
          >
            <FiMessageSquare className="h-3.5 w-3.5" /> Write a message
          </button>
        </div>
        {copied && (
          <p role="status" className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full border border-emerald-400/40 bg-[#121216] px-3 py-1 font-mono text-[11px] text-emerald-300">
            Email copied
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
