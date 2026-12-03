import type { CSSProperties } from "react";

/** Build a style object of CSS custom properties: v({ d: ".2s" }) -> { "--d": ".2s" } */
export function v(vars: Record<string, string | number>, extra?: CSSProperties): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [k, val] of Object.entries(vars)) out[`--${k}`] = val;
  return { ...(out as CSSProperties), ...extra };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Runs cb once the intro loader has finished (body.ready). Returns a cleanup. */
export function onReady(cb: () => void): () => void {
  if (document.body.classList.contains("ready")) {
    cb();
    return () => {};
  }
  window.addEventListener("dossier:ready", cb, { once: true });
  return () => window.removeEventListener("dossier:ready", cb);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Deterministic fingerprint path for the ID card. */
export function fingerprintPath(): string {
  let d = "";
  for (let i = 0; i < 11; i++) {
    const rx = 4 + i * 2.6, ry = rx * 1.32, cx = 30, cy = 40;
    const a0 = -Math.PI * (0.05 + (i % 3) * 0.06);
    const a1 = Math.PI * (1.05 + (i % 2) * 0.08);
    for (let k = 0; k <= 28; k++) {
      const a = a0 + ((a1 - a0) * k) / 28;
      const x = cx + rx * Math.cos(Math.PI + a);
      const y = cy - ry * Math.sin(a) * (a > Math.PI ? 0.55 : 1);
      d += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    }
  }
  return d.trim();
}
