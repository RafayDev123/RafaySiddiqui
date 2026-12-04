import { Hero } from "@/components/hero/Hero";
import { DesignInMotion } from "@/components/sections/DesignInMotion";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Stack } from "@/components/sections/Stack";
import { AIFocus } from "@/components/sections/AIFocus";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { Faq } from "@/components/sections/Faq";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import pageMetadata from "@/data/pageMetadata.json";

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
