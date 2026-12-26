import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { DeskExperience } from "@/components/desk/DeskExperience";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * Full JHANVERSE scrollable digital universe (Stage 5).
 * Each section stays cleanly modular and reads its content from `data/*.ts`.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="scroll-mt-[var(--nav-height)] focus:outline-none">
        <DeskExperience />
        <AboutSection />
        <ProjectsSection />
        <AchievementsSection />
        <JournalSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
