import { Analytics } from '@vercel/analytics/react';
import { HeroSection } from './modules/HeroSection';
import { AboutSection } from './modules/AboutSection';
import { ProjectsSection } from './modules/ProjectsSection';
import { SkillsSection } from './modules/SkillsSection';
import { ContactsSection } from './modules/ContactsSection';
import { Header } from './shared/components/Header';
import { Footer } from './shared/components/Footer';
import { CursorEffects } from './shared/components/CursorEffects';
import { Snowfall } from './shared/components/Snowfall/Snowfall';

const month = new Date().getMonth();
const isWinter = month === 11 || month === 0 || month === 1;

export const App = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactsSection />
      </main>
      <Footer />
      <CursorEffects />
      {isWinter && <Snowfall />}
      <Analytics />
    </>
  );
};
