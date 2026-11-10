import React, { useState, useEffect } from 'react';
import { 
  Bot, Volume2, VolumeX, Music, Menu, X, 
  Terminal, Sparkles, FileText, ChevronRight 
} from 'lucide-react';
import { soundEngine } from '../utils/audioEngine';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenChat: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenChat, onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    soundEngine.playBeep(700, 0.05);
  };

  const toggleMusic = () => {
    const playing = soundEngine.toggleMusic();
    setIsMusicPlaying(playing);
    soundEngine.playBeep(850, 0.05);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Hackathons', href: '#hackathons' },
    { name: 'Interests', href: '#interests' },
    { name: 'Profiles', href: '#profiles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-cyan-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={() => soundEngine.playBeep(1100, 0.04)}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="relative w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition">
            <Bot className="w-5 h-5 group-hover:scale-110 transition duration-300" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-wider text-white">
              CHARAN<span className="text-cyan-400">.AI</span>
            </span>
            <span className="block text-[10px] font-mono text-slate-400 tracking-widest uppercase">
              NOVA REPRESENTATIVE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => soundEngine.playBeep(900, 0.03)}
              className="text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-cyan-400 transition relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Controls & CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Ambient Music Toggle */}
          <button
            onClick={toggleMusic}
            title={isMusicPlaying ? 'Stop Ambient Music' : 'Start Ambient Synth Drone'}
            className={`p-2 rounded-lg border transition flex items-center gap-1.5 text-xs font-mono ${
              isMusicPlaying
                ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Music className={`w-3.5 h-3.5 ${isMusicPlaying ? 'animate-bounce' : ''}`} />
            <span className="hidden xl:inline">{isMusicPlaying ? 'MUSIC ON' : 'MUSIC'}</span>
          </button>

          {/* Sound & Voice Mute Toggle */}
          <button
            onClick={toggleMute}
            title={isMuted ? 'Unmute NOVA Audio' : 'Mute NOVA Audio'}
            className={`p-2 rounded-lg border transition ${
              isMuted
                ? 'bg-red-950/60 border-red-500/50 text-red-400'
                : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:text-cyan-400'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Resume Modal Trigger */}
          <button
            onClick={() => {
              soundEngine.playBeep(1000, 0.04);
              onOpenResume();
            }}
            className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-850 border border-slate-700 hover:border-cyan-500/40 text-xs font-mono text-slate-200 hover:text-cyan-300 transition flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>Resume</span>
          </button>

          {/* Talk to NOVA CTA */}
          <button
            onClick={() => {
              soundEngine.playSuccess();
              onOpenChat();
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs tracking-wider uppercase transition shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center gap-2 group"
          >
            <Bot className="w-4 h-4 text-black group-hover:rotate-12 transition" />
            <span>Talk to NOVA</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => {
              soundEngine.playSuccess();
              onOpenChat();
            }}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-bold text-xs uppercase flex items-center gap-1.5"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>NOVA</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-cyan-500/30 px-6 py-6 backdrop-blur-xl space-y-4">
          <div className="flex flex-col space-y-3 font-mono text-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  soundEngine.playBeep(900, 0.04);
                  setMobileMenuOpen(false);
                }}
                className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 border-b border-slate-900"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-cyan-500/50" />
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-2 border-t border-cyan-500/20">
            <button
              onClick={toggleMusic}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300 flex items-center justify-center gap-2"
            >
              <Music className="w-3.5 h-3.5" />
              <span>{isMusicPlaying ? 'Music: ON' : 'Music: OFF'}</span>
            </button>
            <button
              onClick={toggleMute}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 flex items-center justify-center gap-2"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 rounded-lg bg-slate-900 border border-cyan-500/40 text-xs font-mono text-cyan-300 flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>View / Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

