import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import { useMotionPreference } from "@/lib/MotionPreferenceContext";

const band1 = [
  "Let's work together",
  "Available for freelance",
  "Open to opportunities",
  "Let's build something great",
  "Ready to ship",
];

const band2 = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP Motion",
  "AI-Powered Dev",
  "Responsive",
  "Pixel-Perfect",
];

function Band({
  items,
  outline,
  bandRef,
}: {
  items: string[];
  outline?: boolean;
  bandRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const row = [...items, ...items, ...items];
  return (
    <div
      ref={bandRef}
      className="flex w-max items-center gap-6 whitespace-nowrap py-3"
      aria-hidden="true"
    >
      {row.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center gap-6">
          <span
            className={
              outline
                ? "text-outline font-display text-[clamp(1.6rem,3.5vw,2.8rem)] font-bold uppercase tracking-[-0.02em]"
                : "font-display text-[clamp(1.6rem,3.5vw,2.8rem)] font-bold uppercase tracking-[-0.02em] text-[var(--text)]"
            }
          >
            {item}
          </span>
          <span className="text-[var(--accent)]" aria-hidden>
            •
          </span>
        </span>
      ))}
    </div>
  );
}

// Two tilted bands that drift in opposite directions as you scroll —
// one hollow outline type, one solid. Pure scroll linkage, no timed loop.
export function Marquee() {
  const rootRef = useRef<HTMLElement>(null);
  const band1Ref = useRef<HTMLDivElement>(null);
  const band2Ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionPreference();

  useGSAP(
    () => {
      if (reduced) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          band1Ref.current,
          { xPercent: -6 },
          {
            xPercent: 0,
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
          band2Ref.current,
          { xPercent: 0 },
          {
            xPercent: -6,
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

  return (
    <section
      ref={rootRef}
      aria-label="Highlights"
      className="overflow-hidden border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="-mx-4 -rotate-2 border-y border-[var(--border)] bg-[var(--surface)]">
        <Band items={band1} outline bandRef={band1Ref} />
      </div>
      <div className="-mx-4 mt-4 rotate-[1.5deg] border-y border-[var(--border)]">
        <Band items={band2} bandRef={band2Ref} />
      </div>
      <p className="sr-only">
        Let&apos;s work together. Available for freelance. React, Next.js,
        TypeScript, Tailwind CSS, GSAP motion, AI-powered development.
      </p>
    </section>
  );
}
