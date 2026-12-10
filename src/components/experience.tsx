import { FiBriefcase, FiMapPin } from "react-icons/fi";
import { experience } from "@/data/profile";
import { Reveal, SectionHeading } from "./ui";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <Reveal>
        <SectionHeading
          id="experience-heading"
          icon={<FiBriefcase className="h-4 w-4" />}
          lead="Work"
          accent="Log"
          hint={<span className="hidden font-mono text-xs text-zinc-400 sm:inline-block">git log --author=talha</span>}
        />
      </Reveal>

      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <Reveal delay={i * 120}>
              <span
                aria-hidden
                className={`absolute top-7 -left-[31px] h-3 w-3 rounded-full border-2 sm:-left-[47px] ${
                  job.current ? "border-emerald-400 bg-emerald-400/30 shadow-[0_0_14px_rgba(52,211,153,0.7)]" : "border-zinc-500 bg-[#09090b]"
                }`}
              />
              <article className="surface-card spotlight rounded-3xl p-6 sm:p-7">
                <header className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">{job.role}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-zinc-400">
                      <span className="font-semibold text-emerald-300">{job.company}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="inline-flex items-center gap-1"><FiMapPin className="h-3 w-3" />{job.place}</span>
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
                      job.current ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300" : "border-white/10 text-zinc-400"
                    }`}
                  >
                    {job.current && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />}
                    {job.period}
                  </span>
                </header>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
