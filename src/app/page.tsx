import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Dock } from "@/components/dock";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Loader } from "@/components/loader";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";
import { Spotlight } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Loader />
      <Spotlight />
      <div aria-hidden className="page-bg pointer-events-none fixed inset-0 z-0" />
      <Nav />
      <main className="relative z-10 w-full flex-1">
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
      </main>
      <Contact />
      <Dock />
    </>
  );
}
