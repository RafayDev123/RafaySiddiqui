import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.7)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.85)] sm:p-7">
      <Link
        to={`/work/${project.slug}`}
        data-cursor="hover"
        className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
      >
        <div className={reversed ? "lg:order-2" : ""}>
          <ProjectVisual
            project={project}
            className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] transition-transform duration-500 ease-out sm:aspect-[16/10]"
          />
        </div>

        <div className={reversed ? "lg:order-1" : ""}>
          <span className="font-mono text-xs text-[var(--text-faint)]">
            {String(index + 1).padStart(2, "0")} — {project.category}
          </span>
          <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--text-muted)]">
            {project.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.technologies.map((t) => (
              <li
                key={t}
                className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]"
              >
                {t}
              </li>
            ))}
          </ul>
          <span className="mt-6 inline-flex flex-wrap items-center gap-3 text-sm font-medium text-[var(--text)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2 text-[13px] text-[var(--bg)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
              View case study
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
            {project.liveUrl && (
              <span className="rounded-full border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                Live demo
              </span>
            )}
            {project.githubUrl && (
              <span className="rounded-full border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                GitHub
              </span>
            )}
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
