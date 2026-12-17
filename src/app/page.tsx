import { PortfolioInteractions } from "@/components/providers/PortfolioInteractions";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { StudioBackdrop, getBackdropSlots } from "@/components/ui/StudioBackdrop";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AiWorkflowSection } from "@/components/sections/AiWorkflowSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { StackAndCredentialsSection } from "@/components/sections/StackAndCredentialsSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

/**
 * Server Component page. Static sections (StudioBackdrop, HeroSection,
 * ExperienceSection shell, StackAndCredentialsSection shell, ContactFooter)
 * render on the server; interactive client sections receive server-rendered
 * backdrops via `backdrops` slot props.
 */
export default function Home() {
  return (
    <PortfolioInteractions>
      <div className="relative min-h-screen text-foreground">
        {/* Global Blueprint HUD Backdrop */}
        <StudioBackdrop />

        {/* Native CSS Scroll-Driven Top Progress Bar */}
        <ScrollProgressBar />

        {/* Floating Pill Navbar */}
        <Navbar />

        {/* Clean 6-Chapter Storytelling Flow */}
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
