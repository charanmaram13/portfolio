import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, MapPin, Compass, Award, Lightbulb, 
  Rocket, BookOpen, User, CheckCircle2 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 border-t border-cyan-500/10">
      {/* Background Subtle Cyber Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <User className="w-3.5 h-3.5" />
            <span>ORIGIN & TRAJECTORY</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-cyan-400">Charan Maram</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            A developer who sees code as a medium to engineer solutions, empower communities, and incubate technological products.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Core Persona & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Persona Holographic Card */}
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.08)] backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                <span>The Vision</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans mb-4">
                "I don't just write code. I build possibilities." Charan approaches software engineering not as routine syntax, but as the systematic creation of real-world value. From utilizing satellite imagery to monitor rural lakes to harnessing Google's Gemma 4 for personalized learning, his focus is on tangible outcomes.
              </p>

              {/* Personality Pills */}
              <div className="space-y-2 pt-2 border-t border-cyan-500/15">
                <span className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider block">
                  Core Attributes:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PORTFOLIO_DATA.brand.personality.map((trait, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span>{trait}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Geographical Base Card */}
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-md">
              <h3 className="font-display text-base font-bold text-white mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Location & Origins</span>
              </h3>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">Current Base:</span>
                  <span className="text-cyan-300 font-medium">Hyderabad, Telangana, India</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">Hometown:</span>
                  <span className="text-slate-200">Vinukonda, Andhra Pradesh, India</span>
                </div>
              </div>
            </div>

            {/* Primary Goals Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-slate-950 border border-cyan-500/25">
              <h3 className="font-display text-base font-bold text-white mb-3 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-cyan-400" />
                <span>Primary Aspirations</span>
              </h3>
              <ul className="space-y-2 text-xs font-sans text-slate-300">
                {PORTFOLIO_DATA.brand.goals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Verified Academic Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.06)] backdrop-blur-md">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-cyan-500/20">
                <h3 className="font-display text-xl font-bold text-white flex items-center gap-2.5">
                  <GraduationCap className="w-6 h-6 text-cyan-400" />
                  <span>Verified Education Journey</span>
                </h3>
                <span className="text-xs font-mono px-3 py-1 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                  VERIFIED DATA
                </span>
              </div>

              {/* Timeline Items */}
              <div className="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-transparent">
                
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="relative group"
                  >
                    {/* Glowing Timeline Node */}
                    <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:scale-125 transition-transform duration-300 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                    </div>

                    {/* Education Card Body */}
                    <div className="p-4 sm:p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition duration-300 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-white group-hover:text-cyan-300 transition">
                          {edu.degree}
                        </h4>
                        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-2.5 py-0.5 rounded border border-cyan-500/30">
                          {edu.period}
                        </span>
                      </div>

                      <div className="text-xs font-mono text-slate-300">
                        <span className="text-slate-100 font-semibold">{edu.institution}</span>
                        {edu.collaboration && (
                          <span className="text-cyan-400/90 block sm:inline sm:ml-2">
                            • {edu.collaboration}
                          </span>
                        )}
                      </div>

                      {/* Score Highlight if present */}
                      {edu.score && (
                        <div className="inline-block my-1 px-2.5 py-1 rounded bg-blue-950/60 border border-blue-500/30 text-xs font-mono text-blue-300">
                          <span className="text-slate-400 mr-1.5">Academic Distinction:</span>
                          <span className="font-bold text-white">{edu.score}</span>
                        </div>
                      )}

                      <div className="text-xs text-slate-400 flex items-center gap-1.5 font-mono pt-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span>{edu.location}</span>
                      </div>

                      {edu.details && (
                        <ul className="pt-2 border-t border-slate-800/80 space-y-1 text-xs text-slate-300 font-sans">
                          {edu.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-1.5">
                              <span className="text-cyan-400 mt-0.5">›</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                ))}

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

