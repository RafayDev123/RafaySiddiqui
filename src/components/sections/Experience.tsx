import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/data/site";
import { cn } from "@/utils/cn";

// Redesigned as a timeline: a sticky heading on the left, and one card per
// role on a vertical rail on the right. Reads as a career story, not a list.
export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-[var(--border)] py-24 sm:py-28" aria-label="Experience">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Experience"
              title="Real client work, since 2023."
              description="My day-to-day at Sidz Solution — turning Figma designs into production-ready frontend."
            />
            <Reveal delay={0.1} className="mt-8 hidden lg:block">
              <p className="border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--text-muted)]">
                One role, still going. The work below is what actually fills
                the days — not a job title.
              </p>
            </Reveal>
          </div>

          <ol className="relative space-y-8 border-l border-[var(--border)] pl-8 sm:pl-10">
            {experience.map((job, jobIndex) => {
              const isCurrent = /present/i.test(job.period);
              return (
                <Reveal key={job.company} as="li" delay={jobIndex * 0.06} className="relative">
                  <span
                    className="absolute -left-8 top-8 h-3 w-3 -translate-x-[5px] rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] ring-2 ring-[var(--accent)]/30 sm:-left-10"
                    aria-hidden
                  />
                  <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.7)] sm:p-8">
                    <div className="flex flex-wrap items-start gap-4">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] font-display text-lg font-medium text-[var(--accent)]"
                        aria-hidden
                      >
                        {job.company.charAt(0)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-xl font-medium text-[var(--text)] sm:text-2xl">
                            {job.company}
                          </h3>
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                              Current role
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">{job.role}</p>
                      </div>
                      <p className="font-mono text-xs leading-relaxed text-[var(--text-faint)] sm:text-right">
                        {job.period}
                        <br />
                        {job.location}
                      </p>
                    </div>

                    <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {job.summary}
                    </p>

                    <div className="mt-8 border-t border-[var(--border)] pt-6">
                      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
                        What the days actually look like
                      </p>
                      <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                        {job.points.map((point, i) => (
                          <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-muted)]">
                            <span className="font-mono text-xs text-[var(--accent)]" aria-hidden>
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-12 lg:pl-[400px]">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
          >
            See the work that came out of it
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
