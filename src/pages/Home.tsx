import { Hero } from "@/components/hero/Hero";
import { lazySection } from "@/components/LazySection";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import pageMetadata from "@/data/pageMetadata.json";

// Below-fold sections load as separate chunks only when scrolled near, so
// the initial bundle carries just the hero. Placeholder heights approximate
// each section to keep layout stable while its chunk loads.
const DesignInMotion = lazySection(
  () => import("@/components/sections/DesignInMotion"),
  "DesignInMotion",
  "100vh",
);
const SelectedWork = lazySection(
  () => import("@/components/sections/SelectedWork"),
  "SelectedWork",
  "100vh",
);
const Marquee = lazySection(
  () => import("@/components/sections/Marquee"),
  "Marquee",
  "40vh",
);
const About = lazySection(
  () => import("@/components/sections/About"),
  "About",
  "80vh",
);
const Experience = lazySection(
  () => import("@/components/sections/Experience"),
  "Experience",
  "70vh",
);
const Stack = lazySection(
  () => import("@/components/sections/Stack"),
  "Stack",
  "70vh",
);
const WhatIBuild = lazySection(
  () => import("@/components/sections/WhatIBuild"),
  "WhatIBuild",
  "80vh",
);
const Services = lazySection(
  () => import("@/components/sections/Services"),
  "Services",
  "80vh",
);
const AIFocus = lazySection(
  () => import("@/components/sections/AIFocus"),
  "AIFocus",
  "70vh",
);
const GitHubSection = lazySection(
  () => import("@/components/sections/GitHubSection"),
  "GitHubSection",
  "80vh",
);
const Faq = lazySection(
  () => import("@/components/sections/Faq"),
  "Faq",
  "70vh",
);
const Contact = lazySection(
  () => import("@/components/sections/Contact"),
  "Contact",
  "90vh",
);

export default function Home() {
  useDocumentMeta({
    ...pageMetadata.home,
  });

  return (
    <main id="main">
      <Hero />
      <DesignInMotion />
      <SelectedWork />
      <Marquee />
      <About />
      <Experience />
      <Stack />
      <WhatIBuild />
      <Services />
      <AIFocus />
      <GitHubSection />
      <Faq />
      <Contact />
    </main>
  );
}
