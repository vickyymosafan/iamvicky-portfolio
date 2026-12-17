import { PortfolioInteractions } from "@/app/PortfolioInteractions";
import { ContactFooter } from "@/features/contact";
import { ExperienceSection } from "@/features/experience";
import { HeroSection } from "@/features/hero";
import { Navbar, StoryChapterRail } from "@/features/navigation";
import { StackAndCredentialsSection } from "@/features/stack-credentials";
import { PinnedNarrativeStory } from "@/features/story";
import { WorkSection } from "@/features/work";
import { AiWorkflowSection } from "@/features/workflow";
import { ScrollProgressBar } from "@/shared/motion/scroll-progress-bar";
import { StudioBackdrop } from "@/shared/ui/backdrops";

/**
 * MotionCraft Paket A Scrollytelling Composition Root for `/` (Single Solar-Obsidian Dark Theme):
 * - 01: Chamfered Architectural Cinema Hero (`chamfer-cinema-hero`)
 * - 02: Pinned Narrative Scrollytelling Spine (`scrollytelling-pinned-chapters`)
 * - 03: Pinned Horizontal Film Reel (`gsap-horizontal-scrollytelling`)
 *       + Sticky Stacking Depth Deck (`sticky-stacking-cards`)
 *       + Scramble Archive Directory (`scramble-portfolio-directory`)
 *       + Velocity-Skew Dual Marquee (`velocity-skew-dual-marquee`)
 * - 04: Craftrig MCP Interactive Bezier Node Constellation (`interactive-node-constellation`)
 * - 05: Career Monograph Chronicle Ruler (`chronicle-career-monograph`)
 * - 06: Asymmetric Container-Query Telemetry Bento (`bento-asymmetric-telemetry`)
 * - 07: Magnetic Closing Stage + Architectural Editorial Footer (`cta-magnetic-stage` + `footer-editorial-index`)
 */
export default function Home() {
  return (
    <PortfolioInteractions>
      <div className="relative min-h-screen text-foreground">
        <StudioBackdrop />
        <ScrollProgressBar />
        <Navbar />
        <StoryChapterRail />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <PinnedNarrativeStory />
          <WorkSection />
          <AiWorkflowSection />
          <ExperienceSection />
          <StackAndCredentialsSection />
        </main>

        <ContactFooter />
      </div>
    </PortfolioInteractions>
  );
}
