import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Users, Award, ExternalLink, Flag } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const HackathonsSection: React.FC = () => {
  return (
    <section id="hackathons" className="relative py-24 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" />
            <span>COMPETITIVE HACKING & SPRINT ENGINEERING</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Hackathons & <span className="text-cyan-400">Innovations</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            High-velocity problem-solving, rapid prototyping, and real-world system deployments under intensive sprint constraints.
          </p>
        </div>

        {/* Hackathon Cards Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.hackathons.map((hack, idx) => (
            <motion.div
              key={hack.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative p-6 sm:p-7 rounded-2xl bg-slate-950/80 border border-cyan-500/25 hover:border-cyan-400 transition-all duration-300 flex flex-col justify-between shadow-[0_0_30px_rgba(0,240,255,0.06)] hover:shadow-[0_0_35px_rgba(0,240,255,0.18)] hover:-translate-y-1 backdrop-blur-md"
            >
              <div>
                {/* Year / Period Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    <span>{hack.period}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    EVENT #{idx + 1}
                  </span>
                </div>

                {/* Event Title & Project */}
                <h3 className="font-display text-xl font-bold text-white mb-1.5">
                  {hack.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400 mb-3 font-semibold">
                  Project: {hack.project}
                </div>

                {/* Role */}
                <div className="text-xs font-mono text-slate-400 mb-4 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  <span>Role: {hack.role}</span>
                </div>

                {/* Narrative */}
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mb-4">
                  {hack.description}
                </p>

                {/* Key Technical Highlight */}
                {hack.highlight && (
                  <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-mono text-cyan-300/90 mb-4">
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider mb-0.5">
                      Technical Impact:
                    </span>
                    {hack.highlight}
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-slate-900 flex flex-wrap gap-1.5">
                {hack.tags.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

