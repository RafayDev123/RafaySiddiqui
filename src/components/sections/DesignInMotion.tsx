import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import gsap from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { featuredProjects, type Project } from "@/data/projects";
import { useMotionPreference } from "@/lib/MotionPreferenceContext";

const reelProjects = featuredProjects.slice(0, 6);

function ReelCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      data-cursor="view"
      className="group block"
      aria-label={`${project.title} — view case study`}
    >
      <div
        data-reel-img
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="aspect-[16/10] w-full bg-[var(--surface)]" aria-hidden />
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <h3 className="font-display text-lg font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
          {project.title}
        </h3>
        <span className="shrink-0 font-mono text-[11px] text-[var(--text-faint)]">
          {project.category}
        </span>
      </div>
    </Link>
  );
}

// "Design in motion": a kinetic headline whose two lines slide apart as you
// scroll, followed by a scroll-driven 3D cover-flow reel of the work.
// On small screens or reduced motion it degrades to a plain swipeable row.
export function DesignInMotion() {
  const rootRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const { reduced } = useMotionPreference();
  const [arcMode, setArcMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setArcMode(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  // Kinetic headline: the two lines travel in opposite directions, scrubbed.
  useGSAP(
    () => {
      if (reduced) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          line1Ref.current,
          { xPercent: -5 },
          {
            xPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
        gsap.fromTo(
          line2Ref.current,
          { xPercent: 5 },
          {
            xPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }, rootRef);
      return () => ctx.revert();
    },
    { scope: rootRef, dependencies: [reduced] },
  );

  // Cover-flow arc: pinned, scroll rotates the arc so the next card swings
  // into the centre. Centre card faces you; the rest rotate away and recede.
  useGSAP(
    () => {
      if (!arcMode || reduced) return;
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length === 0) return;
      const n = cards.length;
      const applyArc = (active: number) => {
        cards.forEach((card, i) => {
          const offset = i - active;
          const abs = Math.abs(offset);
          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x: offset * 360,
            rotationY: -offset * 26,
            z: -abs * 150,
            scale: 1 - Math.min(abs * 0.07, 0.25),
            // Far cards leave the stage entirely; near cards stay fully
            // opaque so their captions keep readable contrast — only the
            // image dims as it recedes (see below).
            autoAlpha: abs > 3.2 ? 0 : 1,
          });
          const img = card.querySelector<HTMLElement>("[data-reel-img]");
          if (img) {
            gsap.set(img, { opacity: 1 - Math.min(abs * 0.18, 0.45) });
          }
        });
      };
      applyArc(0);
      const tween = gsap.to(
        { progress: 0 },
        {
          progress: n - 1,
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=1800",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => applyArc(self.progress * (n - 1)),
          },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: rootRef, dependencies: [arcMode, reduced] },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Design in motion"
      className="overflow-hidden border-b border-[var(--border)]"
    >
      <h2 className="sr-only">Design in motion — selected project previews</h2>
      {/* Kinetic headline */}
      <div className="py-14 sm:py-20">
        <Container>
          <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-[var(--text-faint)]">
            Design in motion — first screens of real work
          </p>
        </Container>
        <div className="mt-8 select-none px-4" aria-hidden="true">
          <span
            ref={line1Ref}
            className="block w-max whitespace-nowrap font-display text-[clamp(2.6rem,9.5vw,8rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--text)]"
          >
            DESIGN IN
          </span>
          <span className="block text-right">
            <span
              ref={line2Ref}
              className="text-outline inline-block w-max whitespace-nowrap font-display text-[clamp(2.6rem,9.5vw,8rem)] font-bold leading-[0.95] tracking-[-0.03em]"
            >
              MOTION
            </span>
          </span>
        </div>
        <Container>
          <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-faint)]">
            Keep scrolling — the work moves with you
          </p>
        </Container>
      </div>

      {/* Cover-flow reel */}
      {arcMode ? (
        <div ref={pinRef} className="relative flex h-[82vh] items-center justify-center">
          <div className="relative h-[56vh] w-full [perspective:1400px]">
            {/* Orbit line under the arc */}
            <svg
              className="pointer-events-none absolute left-1/2 top-[68%] h-[220px] w-[86%] -translate-x-1/2 text-[var(--border-strong)]"
              viewBox="0 0 1000 220"
              fill="none"
              aria-hidden="true"
            >
              <ellipse cx="500" cy="110" rx="480" ry="100" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {reelProjects.map((project, i) => (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute left-1/2 top-1/2 w-[min(58vw,480px)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <ReelCard project={project} />
              </div>
            ))}
          </div>
          <p className="absolute bottom-8 left-1/2 w-full -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-faint)]">
            Scroll to rotate the reel
          </p>
        </div>
      ) : (
        <div className="pb-12 sm:pb-16">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
            {reelProjects.map((project) => (
              <div key={project.id} className="w-[82vw] shrink-0 snap-center sm:w-[440px]">
                <ReelCard project={project} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-faint)]">
            Swipe through the reel
          </p>
        </div>
      )}

      <Container className="pb-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
          <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-muted)]">
            Sites, stores and experiments — a reel of first screens from the
            work, shared as it happens.
          </p>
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
