import { LanguageProvider } from './contexts/LanguageContext';
import { LanguageToggle } from './components/LanguageToggle';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <LanguageToggle />
        <Navigation />
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </LanguageProvider>
  );
}
