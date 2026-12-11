import { useEffect } from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { ContactSection } from '../sections/ContactSection';

export default function HomePage() {
  useEffect(() => {
    document.title =
      'Dibyanshu Chauhan | Full-Stack JavaScript Developer — MERN & AI Integration';
  }, []);

  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ExperienceSection />
      <PhilosophySection />
      <ContactSection />
    </main>
  );
}
