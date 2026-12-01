import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/site";
import { cn } from "@/utils/cn";

// Redesigned as cards: each category is its own card, with a number, a
// count, and its tools as pills. The AI card is highlighted — it's the
// focus the site keeps coming back to, so it gets the accent treatment.
export function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 border-b border-[var(--border)] py-24 sm:py-28" aria-label="Technology stack">
      <Container>
        <SectionHeading
          eyebrow="Current focus"
          title="What I'm building with."
          description="The core toolkit, plus the AI-assisted layer that increasingly sits alongside it."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const isAi = /ai/i.test(category.title);
            return (
              <Reveal key={category.title} delay={(i % 3) * 0.06} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7",
                    isAi
                      ? "border-[var(--accent)]/50 bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg font-medium leading-snug text-[var(--text)]">
                      {category.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-[var(--text-faint)]" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {category.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)]">
                    {category.items.length} {category.items.length === 1 ? "tool" : "tools"}
                    {isAi && <span className="text-[var(--accent)]"> · Active focus</span>}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
