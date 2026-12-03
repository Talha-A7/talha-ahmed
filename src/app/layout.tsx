import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Stencil, Caveat, Courier_Prime, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-mono" });
const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--f-type" });
const stencil = Big_Shoulders_Stencil({ subsets: ["latin"], axes: ["opsz"], variable: "--f-stencil" });
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--f-hand" });

export const metadata: Metadata = {
  title: "Talha Ahmed — Personnel File",
  description: "Talha Ahmed — Full Stack Developer. React, Next.js, React Native, Node, Supabase, AI. Lahore, Pakistan.",
};

export const viewport: Viewport = { themeColor: "#141210" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [serif, mono, type, stencil, hand].map((f) => f.variable).join(" ");
  return (
    // `locked` stops scrolling until the intro loader finishes
    <html lang="en" className={`locked ${fonts}`}>
      <body>{children}</body>
    </html>
  );
}
