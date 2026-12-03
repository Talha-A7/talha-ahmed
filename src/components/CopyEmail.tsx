"use client";

import { useRef } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const stamp = useRef<HTMLSpanElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {}
    const c = stamp.current;
    if (!c) return;
    c.classList.remove("on");
    void c.offsetWidth; // restart the animation
    c.classList.add("on");
  };
  return (
    <>
      <button className="mini" type="button" onClick={copy}>
        Copy
      </button>
      <span className="copied" ref={stamp}>
        Copied
      </span>
    </>
  );
}
