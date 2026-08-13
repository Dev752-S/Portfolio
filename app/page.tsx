import { Hero } from "@/components/hero/Hero";
import { AboutSkillsSection } from "@/components/about/AboutSkillsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { ContactSection } from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSkillsSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceTimeline />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}

