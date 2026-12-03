"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/dossier";
import { pad2 } from "@/lib/util";
import Clock from "./Clock";

/** Fixed top bar + right-hand section index, both tracking the section in view. */
export default function Chrome() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="topbar">
        <a href="#file" className="brand">
          <b>TA</b>
          <span>Personnel file</span>
        </a>
        <span className="cls">Confidential — for hiring eyes only</span>
        <div className="right">
          <span className="clock">
            <Clock prefix="LHR " suffix=" PKT" />
          </span>
          <span className="page">
            PG {pad2(active + 1)}/{pad2(sections.length)}
          </span>
        </div>
      </header>

      <nav className="index" aria-label="Sections">
        {sections.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} className={i === active ? "on" : undefined}>
            <span>
              {pad2(i)} — {s.label}
            </span>
            <i />
          </a>
        ))}
      </nav>
    </>
  );
}
