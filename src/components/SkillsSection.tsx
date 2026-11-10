import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Cpu, Database, Wrench, Layers, 
  Sparkles, CheckCircle, ChevronRight, Zap 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

export const SkillsSection: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState(PORTFOLIO_DATA.skills[0].skills[0]);

  const categoryIcons: Record<string, React.ReactNode> = {
    "Programming Languages": <Code2 className="w-4 h-4" />,
    "Frontend Development": <Layers className="w-4 h-4" />,
    "Backend & Systems": <Cpu className="w-4 h-4" />,
    "Databases & Storage": <Database className="w-4 h-4" />,
    "Engineering Tools & Workflows": <Wrench className="w-4 h-4" />,
    "Active Focus & Specialized Interests": <Sparkles className="w-4 h-4" />,
  };

  const activeCategory = PORTFOLIO_DATA.skills[activeCategoryIndex];

  return (
    <section id="skills" className="relative py-24 border-t border-cyan-500/10">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>NEURAL CAPABILITIES & SYSTEMS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-cyan-400">Architecture</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            Specialized engineering proficiencies — grounded in algorithmic foundations and modern AI ecosystems.
          </p>

          {/* Highlighted Core Languages Banner */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 p-2.5 px-4 rounded-2xl bg-cyan-950/40 border border-cyan-400/40 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-slate-300">
              STRONGEST PROGRAMMING CORE:
            </span>
            <span className="px-2.5 py-0.5 rounded bg-cyan-500 text-black font-mono font-bold text-xs tracking-wider shadow-[0_0_10px_#00f0ff]">
              C++
            </span>
            <span className="text-slate-500">&amp;</span>
            <span className="px-2.5 py-0.5 rounded bg-cyan-500 text-black font-mono font-bold text-xs tracking-wider shadow-[0_0_10px_#00f0ff]">
              PYTHON
            </span>
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-cyan-500/20">
          {PORTFOLIO_DATA.skills.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundEngine.playBeep(850 + idx * 50, 0.04);
                setActiveCategoryIndex(idx);
                setSelectedSkill(cat.skills[0]);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all duration-300 ${
                activeCategoryIndex === idx
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300'
              }`}
            >
              {categoryIcons[cat.category] || <Code2 className="w-4 h-4" />}
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Main Interactive Skills Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid: Skill Nodes in Active Category */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="wait">
              {activeCategory.skills.map((skill, sIdx) => {
                const isSelected = selectedSkill.name === skill.name;
                const isTopHighlight = skill.isHighlight;

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: sIdx * 0.05 }}
                    onClick={() => {
                      soundEngine.playBeep(1000, 0.03);
                      setSelectedSkill(skill);
                    }}
                    className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden ${
                      isSelected
                        ? 'bg-slate-900 border-2 border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.25)]'
                        : 'bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/50 hover:bg-slate-900/60'
                    }`}
                  >
                    {/* Glowing highlight indicator for C++ and Python */}
                    {isTopHighlight && (
                      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
                        <div className="absolute top-2 -right-6 w-24 bg-gradient-to-r from-cyan-500 to-blue-500 text-black text-[9px] font-mono font-bold text-center rotate-45 uppercase py-0.5 shadow-sm">
                          CORE
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-display text-lg font-bold text-white flex items-center gap-2">
                        {skill.name}
                      </h4>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        skill.level === 'Core Mastery'
                          ? 'bg-cyan-950 border-cyan-400 text-cyan-300'
                          : skill.level === 'Advanced'
                          ? 'bg-blue-950 border-blue-400 text-blue-300'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}>
                        {skill.level}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-cyan-400/80 pt-2 border-t border-slate-800/80">
                      <span>Click to inspect</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Column: Holographic Skill Deep Dive Inspector */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-950/90 border border-cyan-500/40 shadow-[0_0_35px_rgba(0,240,255,0.12)] backdrop-blur-md relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Inspector Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                    SKILL TELEMETRY INSPECTOR
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  CATEGORY: {activeCategory.category}
                </span>
              </div>

              {/* Skill Name & Level */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedSkill.name}
                  </h3>
                  {selectedSkill.isHighlight && (
                    <span className="px-2.5 py-0.5 rounded bg-cyan-500 text-black text-xs font-mono font-bold uppercase tracking-wider">
                      PRIMARY STRENGTH
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Proficiency Classification:</span>
                  <span className="text-cyan-300 font-semibold">{selectedSkill.level}</span>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                  <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Practical Application & Experience</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    {selectedSkill.description}
                  </p>
                </div>

                {/* Practical Projects where used */}
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
                  <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Verified Project Connections
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {PORTFOLIO_DATA.projects
                      .filter((p) => p.technologies.some((t) => t.toLowerCase().includes(selectedSkill.name.toLowerCase())))
                      .map((p) => (
                        <span
                          key={p.id}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300"
                        >
                          {p.title}
                        </span>
                      ))}
                    {PORTFOLIO_DATA.projects.filter((p) =>
                      p.technologies.some((t) => t.toLowerCase().includes(selectedSkill.name.toLowerCase()))
                    ).length === 0 && (
                      <span className="text-xs text-slate-500 italic font-mono">
                        Integrated across core algorithms & foundational architectures.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer status */}
              <div className="mt-6 pt-4 border-t border-cyan-500/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>NOVA KNOWLEDGE BASE VERIFIED</span>
                <span className="text-cyan-400">STATUS: ACTIVE</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

