import { PortfolioInteractions } from "@/app/PortfolioInteractions";
import { ContactFooter } from "@/features/contact";
import { ExperienceSection } from "@/features/experience";
import { HeroSection } from "@/features/hero";
import { Navbar } from "@/features/navigation";
import { StackAndCredentialsSection } from "@/features/stack-credentials";
import { StoryCinematic } from "@/features/story";
import { ProjectArchiveSection, WorkSection } from "@/features/work";
import { AiWorkflowSection } from "@/features/workflow";
import { AboutSection } from "@/features/about/AboutSection";
import { PreloaderGate } from "@/features/preloader";
import { ScrollProgressBar } from "@/shared/motion/scroll-progress-bar";

/**
 * Systems in Motion composition root:
 * studio-dive hero → pinned narrative → horizontal work reel → AI workflow → archive → contact.
 */
export default function Home() {
  return (
    <PortfolioInteractions>
      <div className="relative min-h-screen text-foreground">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_80%_12%,rgba(200,241,105,0.08),transparent_24%),linear-gradient(180deg,#07110F,#0E1C18_48%,#07110F)]" />
        <ScrollProgressBar />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <PreloaderGate />
          <HeroSection />
          <StoryCinematic />
          <WorkSection />
          <AiWorkflowSection />
          <ProjectArchiveSection />
          <ExperienceSection />
          <StackAndCredentialsSection />
          <AboutSection />
        </main>

        <ContactFooter />
      </div>
    </PortfolioInteractions>
  );
}
