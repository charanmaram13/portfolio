import React from 'react';
import { Bot, ArrowUp, Github, Linkedin, Code, Mail, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundEngine.playBeep(1200, 0.04);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030509] border-t border-cyan-500/20 pt-16 pb-12 overflow-hidden text-slate-400">
      {/* Background Subtle Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-display text-2xl font-black tracking-wider text-white">
                CHARAN<span className="text-cyan-400">.AI</span>
              </span>
            </div>
            
            <p className="font-mono text-sm text-cyan-300/90 italic">
              "{PORTFOLIO_DATA.brand.tagline}"
            </p>
            <p className="text-xs font-mono text-slate-500">
              Autonomous AI Representative [NOVA v2.4] • Charan Maram
            </p>
          </div>

          {/* Profile Links */}
          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO_DATA.brand.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-white flex items-center justify-center transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.brand.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-400 text-slate-300 hover:text-blue-300 flex items-center justify-center transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.brand.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-yellow-400 text-slate-300 hover:text-yellow-300 flex items-center justify-center transition"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.brand.socials.email}
              aria-label="Email Charan"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 flex items-center justify-center transition"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              title="Return to Orbit (Top)"
              className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-900 flex items-center justify-center transition ml-2 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright & system health */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Charan Maram. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-slate-400">CORE STATUS: ALL SYSTEMS NOMINAL</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

