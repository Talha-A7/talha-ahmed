"use client";

import { useState, type FormEvent } from "react";
import { FiCheck, FiCopy, FiFileText, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend: compose the message in the visitor's own mail app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none";

  return (
    <footer id="contact" className="relative z-10 mt-10 border-t border-white/10 bg-[#0c0c0f] px-5 pt-16 pb-32 sm:px-8 md:pb-28">
      <div aria-hidden className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let&apos;s <span className="text-gradient">Build.</span>
              </h2>
              <p className="mt-3 font-mono text-xs text-zinc-400 sm:text-sm">Full-time roles · Product builds · Direct reach</p>
            </div>

            <address className="space-y-3 not-italic">
              <div className="flex items-center gap-3">
                <a href={`mailto:${profile.email}`} className="flex w-fit items-center gap-3 text-zinc-200 transition-colors hover:text-emerald-300">
                  <FiMail className="h-4 w-4" />
                  <span className="text-sm font-medium">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="Copy email address"
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-400 transition-colors hover:border-emerald-400/50 hover:text-white"
                >
                  {copied ? <FiCheck className="h-3.5 w-3.5 text-emerald-300" /> : <FiCopy className="h-3.5 w-3.5" />}
                </button>
                {copied && <span className="font-mono text-[11px] text-emerald-300">Copied</span>}
              </div>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 text-zinc-200 transition-colors hover:text-emerald-400">
                <FaWhatsapp className="h-4 w-4" />
                <span className="text-sm font-medium">{profile.phoneDisplay}</span>
              </a>
            </address>

            <div className="flex items-center gap-3 pt-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer me" aria-label="GitHub profile" className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-300 transition-colors hover:border-white/30 hover:text-white">
                <FiGithub className="h-4 w-4" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn profile" className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-white">
                <FiLinkedin className="h-4 w-4" />
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-white">
                <FiFileText className="h-3.5 w-3.5" /> Resume
              </a>
            </div>
          </div>

          <div className="surface-card spotlight rounded-3xl p-6 sm:p-7 lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input name="name" type="text" required placeholder="Name" className={field} />
                </label>
                <label className="block">
                  <span className="sr-only">Email</span>
                  <input name="email" type="email" required placeholder="Email" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="sr-only">Message</span>
                <textarea name="message" required rows={4} placeholder="Tell me about the role or the product…" className={`${field} resize-none`} />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] text-zinc-500">Opens in your email app</p>
                <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white">
                  Send Message <FiSend className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <span>© 2026 {profile.name}</span>
          <span>Built with Next.js · TypeScript · Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
