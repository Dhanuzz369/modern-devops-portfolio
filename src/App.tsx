import { useEffect } from 'react';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  useScrollAnimation();

  useEffect(() => {
    document.body.style.overflow = 'auto';
  }, []);

  return (
    <>
      <LoadingScreen />
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-slate-800">
        <div className="scroll-progress h-full bg-gradient-to-r from-cyan-400 to-blue-500 origin-left scale-x-0"></div>
      </div>
      
      <div className="relative bg-slate-950">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CertificationsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}

export default App;
