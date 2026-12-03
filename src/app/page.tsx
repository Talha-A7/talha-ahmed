import Chrome from "@/components/Chrome";
import Loader from "@/components/Loader";
import Reveal from "@/components/Reveal";
import { Arsenal, Cases, Contact, Hero, Operations, Summary, Training } from "@/components/sections";
import { subject } from "@/data/dossier";

export default function Home() {
  return (
    <>
      {/* rubber-stamp ink texture, referenced by CSS as url(#stamp) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="stamp" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={3} seed={7} result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.75" result="holes" />
          <feComposite in="SourceGraphic" in2="holes" operator="in" result="speck" />
          <feTurbulence type="turbulence" baseFrequency=".05" numOctaves={2} seed={2} result="warp" />
          <feDisplacementMap in="speck" in2="warp" scale={2.5} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="desk" aria-hidden="true" />
      <Loader />
      <Chrome />
      <Reveal />

      <main>
        <Hero />
        <Summary />
        <Operations />
        <Cases />
        <Arsenal />
        <Training />
        <Contact />
        <div className="eof">
          <b>End of file</b>
          {subject.ref} · {subject.name} · Lahore · {new Date().getFullYear()}
        </div>
      </main>
    </>
  );
}
