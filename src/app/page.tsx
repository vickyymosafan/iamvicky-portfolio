import { PortfolioInteractions } from "@/app/PortfolioInteractions";
import { ContactFooter } from "@/features/contact";
import { ExperienceSection } from "@/features/experience";
import { HeroSection } from "@/features/hero";
import { Navbar } from "@/features/navigation";
import { StackAndCredentialsSection } from "@/features/stack-credentials";
import { WorkSection } from "@/features/work";
import { AiWorkflowSection } from "@/features/workflow";
import { ScrollProgressBar } from "@/shared/motion/scroll-progress-bar";
import { StudioBackdrop, getBackdropSlots } from "@/shared/ui/backdrops";

/**
 * Thin Server Component composition root for `/`.
 * Static sections and SVG backdrops render on the server; interactive client
 * sections receive server-rendered backdrops via `backdrops` slot props.
 */
export default function Home() {
  return (
    <PortfolioInteractions>
      <div className="relative min-h-screen text-foreground">
        <StudioBackdrop />
        <ScrollProgressBar />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <WorkSection backdrops={getBackdropSlots(["work", "archive"])} />
          <AiWorkflowSection backdrops={getBackdropSlots(["workflow"])} />
          <ExperienceSection />
          <StackAndCredentialsSection />
        </main>

        <ContactFooter />
      </div>
    </PortfolioInteractions>
  );
}
