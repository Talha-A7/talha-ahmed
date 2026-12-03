"use client";

import { useEffect } from "react";

/** Adds `.in` to sheets, cards and reveal blocks as they scroll into view. */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          // once revealed, hover transitions on cards should be instant
          if (el.matches(".case, .ev")) setTimeout(() => el.style.setProperty("--d", "0s"), 2000);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".stack, .stack .rv, .case, .op, .training-wrap").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
