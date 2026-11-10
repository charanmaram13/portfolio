import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Cpu, Rocket, TrendingUp, Lightbulb, 
  Globe, Compass, Target 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const InterestsSection: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Cpu: <Cpu className="w-6 h-6 text-cyan-400" />,
    Sparkles: <Sparkles className="w-6 h-6 text-purple-400" />,
    Rocket: <Rocket className="w-6 h-6 text-blue-400" />,
    TrendingUp: <TrendingUp className="w-6 h-6 text-green-400" />,
    Lightbulb: <Lightbulb className="w-6 h-6 text-yellow-400" />,
    Globe: <Globe className="w-6 h-6 text-cyan-400" />,
  };

  return (
    <section id="interests" className="relative py-24 border-t border-cyan-500/10">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <Target className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXPEDITIONS BEYOND SYNTAX</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Interests & <span className="text-cyan-400">Innovation Mindset</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            Code is only the starting line. True innovation lies at the intersection of deep technology, entrepreneurial ventures, and human problem-solving.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.interests.map((interest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.12)] group backdrop-blur-md"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:border-cyan-500/40 group-hover:scale-110 transition duration-300">
                  {iconMap[interest.icon] || <Cpu className="w-6 h-6 text-cyan-400" />}
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition">
                  {interest.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                  {interest.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-900 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 group-hover:text-cyan-400/80 transition">
                <span>Domain Focus #{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Entrepreneurial Statement Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/20 to-slate-950 border border-cyan-500/30 text-center max-w-4xl mx-auto shadow-[0_0_35px_rgba(0,240,255,0.08)]">
          <p className="font-mono text-sm sm:text-base text-cyan-200">
            "I aspire to build ventures that convert emerging intelligence into accessible everyday infrastructure — partnering with forward-thinking engineering teams, accelerators, and startup founders."
          </p>
          <span className="block mt-2 text-xs font-mono text-slate-500 uppercase tracking-widest">
            — Charan Maram • Hyderabad
          </span>
        </div>

      </div>
    </section>
  );
};

