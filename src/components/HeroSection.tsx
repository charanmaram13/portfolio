import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Sparkles, ArrowRight, FileText, Volume2, 
  VolumeX, Play, Square, MessageSquare, Terminal, Shield 
} from 'lucide-react';
import { NovaRobot } from './NovaRobot';
import { soundEngine } from '../utils/audioEngine';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenChat, onOpenResume }) => {
  const [isSpeakingIntro, setIsSpeakingIntro] = useState(false);
  const [subtitle, setSubtitle] = useState<string>('');
  const [hasStartedIntro, setHasStartedIntro] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(soundEngine.getIsMuted());
  }, []);

  const handleStartIntro = () => {
    soundEngine.playSuccess();
    setHasStartedIntro(true);
    setIsSpeakingIntro(true);
    
    soundEngine.speak(
      PORTFOLIO_DATA.nova.introSpeech,
      (textChunk) => {
        setSubtitle(textChunk);
      },
      () => {
        setIsSpeakingIntro(false);
      }
    );
  };

  const handleStopIntro = () => {
    soundEngine.stopSpeech();
    setIsSpeakingIntro(false);
    setSubtitle('');
  };

  const toggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Ambience & Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand, Tagline, Identity & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left z-10"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>DIGITAL AGENT ARCHITECTURE • ACTIVE</span>
            </div>

            {/* Owner & Website Name */}
            <div>
              <p className="font-mono text-sm tracking-widest text-slate-400 uppercase mb-1">
                Portfolio of
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                CHARAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300">MARAM</span>
              </h1>
            </div>

            {/* Main Tagline */}
            <blockquote className="border-l-2 border-cyan-400 pl-4 py-1 font-mono text-base sm:text-lg text-cyan-200/90 font-medium italic">
              "{PORTFOLIO_DATA.brand.tagline}"
            </blockquote>

            {/* Professional Roles Badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {PORTFOLIO_DATA.brand.roles.map((role, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-md bg-slate-900/80 border border-cyan-500/20 text-xs font-mono text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Brief Narrative */}
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans max-w-xl mx-auto lg:mx-0">
              Pursuing <span className="text-slate-200 font-semibold">B.Tech in CSE (AI & ML)</span> at NIAT Hyderabad in collaboration with Chaitanya University (2024–2028). Specialized in algorithms with <span className="text-cyan-300 font-medium">C++</span>, building machine learning pipelines in <span className="text-cyan-300 font-medium">Python</span>, and deploying futuristic full-stack architectures.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-2">
              {/* Explore Projects */}
              <a
                href="#projects"
                onClick={() => soundEngine.playBeep(1000, 0.04)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs tracking-wider uppercase transition shadow-[0_0_25px_rgba(0,240,255,0.35)] flex items-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </a>

              {/* Talk to NOVA */}
              <button
                onClick={() => {
                  soundEngine.playSuccess();
                  onOpenChat();
                }}
                className="px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-mono text-xs tracking-wider uppercase transition flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.15)]"
              >
                <Bot className="w-4 h-4 text-cyan-400" />
                <span>Talk to NOVA</span>
              </button>

              {/* Download Resume */}
              <button
                onClick={() => {
                  soundEngine.playBeep(900, 0.04);
                  onOpenResume();
                }}
                className="px-5 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-300 font-mono text-xs tracking-wider uppercase transition flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: 3D NOVA Robot Stage */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            {/* Holographic Glowing Backdrop Base */}
            <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

            {/* 3D Robot Frame */}
            <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-3xl bg-slate-950/40 border border-cyan-500/30 backdrop-blur-xs overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.15)]">
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-30" />

              {/* Corner Sci-Fi Bracket Highlights */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400 z-10 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-10 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-cyan-400 z-10 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400 z-10 pointer-events-none" />

              {/* The 3D NOVA Robot */}
              <NovaRobot 
                onNovaClick={() => {
                  if (!isSpeakingIntro) {
                    handleStartIntro();
                  } else {
                    onOpenChat();
                  }
                }} 
              />
            </div>

            {/* NOVA Speech Audio Controller & Live Subtitles Bar */}
            <div className="w-full mt-4 bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider">
                    NOVA VOCAL BRIEFING
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!isSpeakingIntro ? (
                    <button
                      onClick={handleStartIntro}
                      className="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{hasStartedIntro ? 'Replay Intro' : 'Play Intro Speech'}</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleStopIntro}
                      className="px-3 py-1 rounded-lg bg-red-950/60 hover:bg-red-900/80 border border-red-500/50 text-red-300 text-xs font-mono flex items-center gap-1.5 transition"
                    >
                      <Square className="w-3 h-3 fill-current" />
                      <span>Skip Intro</span>
                    </button>
                  )}

                  <button
                    onClick={toggleMute}
                    title={isMuted ? 'Unmute' : 'Mute'}
                    className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-400 transition"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                </div>
              </div>

              {/* Subtitle Telemetry Display */}
              <div className="p-2.5 rounded-xl bg-black/60 border border-cyan-500/20 font-mono text-xs text-slate-300 min-h-[46px] flex items-center">
                {isSpeakingIntro && subtitle ? (
                  <p className="text-cyan-300 animate-fade leading-relaxed">
                    <span className="text-cyan-400 font-bold mr-1">&gt; NOVA:</span>
                    "{subtitle}"
                  </p>
                ) : (
                  <p className="text-slate-500 italic">
                    {hasStartedIntro 
                      ? "NOVA has concluded the verbal transmission. Feel free to interact or ask questions."
                      : "Click 'Play Intro Speech' to hear NOVA introduce Charan Maram, or click NOVA directly!"}
                  </p>
                )}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

