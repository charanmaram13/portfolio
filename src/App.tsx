import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HackathonsSection } from './components/HackathonsSection';
import { InterestsSection } from './components/InterestsSection';
import { ProfilesSection } from './components/ProfilesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NovaChatModal } from './components/NovaChatModal';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string | undefined>(undefined);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenChat = (prompt?: string) => {
    setChatInitialPrompt(prompt);
    setIsChatOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#05070d] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Background Cybernetic Noise Grid */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: `radial-gradient(circle, #00f0ff 0.75px, transparent 0.75px)`,
          backgroundSize: '36px 36px'
        }}
      />

      {/* Atmospheric Ambient Glows */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[180px] pointer-events-none z-0" />

      {/* Cinematic Loading Screen */}
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Main Navigation Header */}
          <Navbar 
            onOpenChat={() => handleOpenChat()} 
            onOpenResume={() => setIsResumeOpen(true)} 
          />

          {/* Core Portfolio Sections */}
          <main className="relative z-10">
            {/* Section 2: Hero — Meet NOVA */}
            <HeroSection 
              onOpenChat={handleOpenChat} 
              onOpenResume={() => setIsResumeOpen(true)} 
            />

            {/* Section 3: About Charan */}
            <AboutSection />

            {/* Section 4: Technical Skills */}
            <SkillsSection />

            {/* Section 5: Featured Projects */}
            <ProjectsSection />

            {/* Section 6: Hackathons */}
            <HackathonsSection />

            {/* Section 7: Interests & Innovation */}
            <InterestsSection />

            {/* Section 8: Coding Profiles */}
            <ProfilesSection />

            {/* Section 9: Contact */}
            <ContactSection onOpenChatWithQuery={(query) => handleOpenChat(query)} />
          </main>

          {/* Section 10: Footer */}
          <Footer />

          {/* AI Interactive Chat Modal */}
          <NovaChatModal 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
            initialPrompt={chatInitialPrompt} 
          />

          {/* Curriculum Vitae Modal */}
          <ResumeModal 
            isOpen={isResumeOpen} 
            onClose={() => setIsResumeOpen(false)} 
          />
        </>
      )}
    </div>
  );
};

export default App;

