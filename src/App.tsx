import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { HackathonsSection } from './components/HackathonsSection';
import { InterestsSection } from './components/InterestsSection';
import { ProfilesSection } from './components/ProfilesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#202124] selection:bg-blue-100 selection:text-[#4169E1] font-sans antialiased">
      {/* Top Sticky Navbar with Light Theme */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Portfolio Sections */}
      <main>
        {/* Hero Section with Currently Building Widget */}
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* Featured Projects Section */}
        <ProjectsSection />

        {/* About Section */}
        <AboutSection />

        {/* Education Section */}
        <EducationSection />

        {/* Technical Skills Section */}
        <SkillsSection />

        {/* Hackathons & Competitions */}
        <HackathonsSection />

        {/* Interests & Technical Drive */}
        <InterestsSection />

        {/* Developer Profiles */}
        <ProfilesSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Light Theme Footer */}
      <Footer />

      {/* Resume Overview Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
