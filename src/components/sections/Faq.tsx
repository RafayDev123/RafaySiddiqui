import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useSectionNav } from "@/lib/useSectionNav";
import { cn } from "@/utils/cn";

// Visible FAQ — the same questions and answers are also in the FAQPage
// structured data in index.html, so search engines and AI answers can
// quote this page directly. Keep the two in sync when editing.
export const faqs = [
  {
    question: "Who is Rafay Siddiqui?",
    answer:
      "Rafay Siddiqui is a frontend and web developer in Hyderabad, Pakistan, building responsive websites and web apps with React, Next.js, and TypeScript.",
  },
  {
    question: "What services does Rafay Siddiqui offer?",
    answer:
      "Website design and development, Figma-to-code implementation, React and Next.js interfaces, and AI-assisted development including chatbots and practical AI-powered tools.",
  },
  {
    question: "What technologies does Rafay Siddiqui use?",
    answer:
      "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Material UI, GSAP, Firebase, Supabase and REST APIs, with PostgreSQL and Drizzle ORM for full-stack apps.",
  },
  {
    question: "What are Rafay Siddiqui's recent projects?",
    answer:
      "Auditly, a website audit AI at web-auditly.vercel.app; DuePing, invoice management and payment reminders at dueping-kohl.vercel.app; and PixelTrace, an image metadata analyser at pixeltrace.vercel.app.",
  },
  {
    question: "Is Rafay Siddiqui available for freelance work?",
    answer:
      "Yes — Rafay Siddiqui is available for freelance frontend and web development work. Use the contact section on this page to get in touch.",
  },
  {
    question: "Where is Rafay Siddiqui based?",
    answer:
      "Rafay Siddiqui is based in Hyderabad, Pakistan, and works as a frontend developer at Sidz Solution.",
  },
];

// Modern accordion: one answer open at a time, smooth grid-rows animation,
// rotating plus icon, full keyboard + screen-reader support.
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const goToSection = useSectionNav();

  return (
    <section id="faq" className="scroll-mt-16 border-b border-[var(--border)] py-24 sm:py-28" aria-label="Frequently asked questions">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, answered."
              description="Short, direct answers about who I am, what I build, and how to work with me."
            />
            <Reveal delay={0.1} className="mt-8">
              <button
                onClick={() => goToSection("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Still have a question? Get in touch
              </button>
            </Reveal>
          </div>

          <div>
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={faq.question} delay={i * 0.04}>
                  <div
                    className={cn(
                      "border-b border-[var(--border)] first:border-t transition-colors",
                      open && "border-[var(--border-strong)]"
                    )}
                  >
                    <h3>
                      <button
                        onClick={() => setOpenIndex(open ? null : i)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-button-${i}`}
                        className="flex w-full items-center gap-4 py-6 text-left sm:gap-6"
                      >
                        <span className="hidden font-mono text-xs text-[var(--text-faint)] sm:block" aria-hidden>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "flex-1 font-display text-lg font-medium leading-snug transition-colors sm:text-xl",
                            open ? "text-[var(--accent)]" : "text-[var(--text)]"
                          )}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                            open
                              ? "rotate-45 border-[var(--accent)] bg-[var(--accent)] text-white"
                              : "border-[var(--border-strong)] text-[var(--text-muted)]"
                          )}
                          aria-hidden
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className={cn(
                        "grid transition-all duration-500 ease-in-out",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-7 pl-0 text-[15px] leading-relaxed text-[var(--text-muted)] sm:pl-10">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
