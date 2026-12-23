import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import gsap from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { featuredProjects, projects } from "@/data/projects";
import { useMotionPreference } from "@/lib/MotionPreferenceContext";

const sideProjects = projects.filter((p) => !p.featured);

// Selected work as a pinned horizontal strip: vertical scrolling drives the
// work sideways, one large card at a time — heading panel first, then the
// featured projects, each with just an image, a bold title, one line of
// description and an Explore link. The rest live below as a compact
// side-projects list. On small screens or reduced motion the strip becomes
// a plain swipeable row.
export function SelectedWork() {
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionPreference();
  const [stripMode, setStripMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setStripMode(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  useGSAP(
    () => {
      if (!stripMode || reduced) return;
      const track = trackRef.current;
      const wrap = pinWrapRef.current;
      if (!track || !wrap) return;
      const getAmount = () => Math.max(track.scrollWidth - wrap.clientWidth, 0);
      const tween = gsap.to(track, {
        x: () => -getAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${getAmount()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [stripMode, reduced] },
  );

  return (
    <section id="work" className="scroll-mt-16 border-b border-[var(--border)]" aria-label="Selected work">
      {/* Horizontal strip */}
      <div
        ref={pinWrapRef}
        className={
          stripMode
            ? "flex min-h-svh items-center overflow-hidden py-10 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            : "overflow-x-auto py-14 sm:py-16 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 px-5 sm:gap-10 sm:px-10"
        >
          {/* Heading panel */}
          <div className="flex w-[min(86vw,420px)] shrink-0 snap-center flex-col justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--text-faint)]">
              Projects
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[var(--text)]">
              {"Selected work "}
              <span className="font-serif-accent text-[var(--accent)]">&amp;</span>
              {" side projects"}
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--text-muted)]">
              Real projects, built end to end — including three full-stack
              Next.js apps: Auditly, DuePing and PixelTrace.
            </p>
            <Link
              to="/work"
              className="group mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
            >
              View all projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
            <p className="mt-10 hidden font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-faint)] lg:block">
              Scroll to move sideways →
            </p>
          </div>

          {/* Featured cards */}
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="w-[min(86vw,660px)] shrink-0 snap-center"
            >
              <Link
                to={`/work/${project.slug}`}
                data-cursor="view"
                className="group block"
                aria-label={`${project.title} — explore project`}
              >
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[var(--text-muted)]">
                  {project.tagline}
                </p>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)]">
                    {project.category}
                  </span>
                  <span className="text-sm font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors group-hover:text-[var(--accent)] group-hover:decoration-[var(--accent)]">
                    Explore project →
                  </span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/* Side projects */}
      <Container className="py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--text-faint)]">
              Side projects
            </p>
            <h3 className="mt-3 font-display text-2xl font-medium text-[var(--text)] sm:text-3xl">
              More things built for fun.
            </h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Storefronts, product UI and things built for fun — the full list,
            with the story behind each.
          </p>
        </div>

        <ul className="mt-10 border-t border-[var(--border)]">
          {sideProjects.map((project, i) => (
            <li key={project.id} className="border-b border-[var(--border)]">
              <Link
                to={`/work/${project.slug}`}
                className="group flex items-center gap-4 py-5 transition-colors sm:gap-6"
              >
                <span className="font-mono text-xs text-[var(--text-faint)]" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-lg font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                    {project.title}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[var(--text-faint)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
