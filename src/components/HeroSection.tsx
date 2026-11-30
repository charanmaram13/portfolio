import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Mail, FileText, Code2, Sparkles, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CurrentlyBuildingWidget } from './CurrentlyBuildingWidget';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Subtle Geometric Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E7EB_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      
      {/* Soft warm ambient gradient blurs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-50/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography, Tagline, Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Small Introduction */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E8E3] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#4169E1]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#6B7280]">
                HELLO, I'M
              </span>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#202124] tracking-tight leading-none mb-3">
                CHARAN MARAM
              </h1>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4169E1] tracking-tight">
                I build useful things with code.
              </p>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-[#6B7280] leading-relaxed max-w-xl font-normal">
              Full Stack Developer and AI/ML enthusiast exploring the intersection of technology, creativity, and real-world problem solving.
            </p>

            {/* Three Clean Buttons: Explore Projects, GitHub, Contact Me */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              {/* Explore Projects */}
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-[#4169E1] hover:bg-blue-700 text-white font-medium text-sm transition-all duration-200 inline-flex items-center gap-2 shadow-sm hover:shadow hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              {/* GitHub */}
              <a
                href={PORTFOLIO_DATA.brand.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#FAFAF7] border border-[#E8E8E3] hover:border-[#6B7280]/40 text-[#202124] font-medium text-sm transition-all duration-200 inline-flex items-center gap-2 shadow-2xs hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4 text-[#202124]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </a>

              {/* Contact Me */}
              <a
                href="#contact"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#FAFAF7] border border-[#E8E8E3] hover:border-[#6B7280]/40 text-[#202124] font-medium text-sm transition-all duration-200 inline-flex items-center gap-2 shadow-2xs hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-[#4169E1]" />
                <span>Contact Me</span>
              </a>

              {/* Resume Quick Link */}
              <button
                onClick={onOpenResume}
                className="px-4 py-3.5 rounded-xl text-[#6B7280] hover:text-[#202124] hover:bg-white text-xs font-medium transition inline-flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#4169E1]" />
                <span>View CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Creative Visual Playground & Currently Building Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center relative"
          >
            {/* Visual Playground Card */}
            <div className="w-full max-w-md bg-white border border-[#E8E8E3] rounded-3xl p-6 sm:p-7 shadow-sm relative overflow-hidden">
              
              {/* Subtle accent corner ornament */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-3xl pointer-events-none" />

              {/* Abstract Floating Geometric Illustration Canvas */}
              <div className="relative h-44 w-full bg-[#FAFAF7] rounded-2xl border border-[#E8E8E3]/80 p-4 flex items-center justify-center overflow-hidden mb-6">
                
                {/* Dot matrix backdrop */}
                <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:12px_12px] opacity-70" />

                {/* Floating Geometric Elements (No robots, no avatars) */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, 4, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-8 top-7 w-12 h-12 rounded-2xl bg-white border border-[#E8E8E3] shadow-xs flex items-center justify-center"
                >
                  <Code2 className="w-6 h-6 text-[#4169E1]" />
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 8, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute right-10 top-6 w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 shadow-2xs flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5 text-[#4169E1]" />
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    rotate: [0, 6, 0]
                  }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute right-14 bottom-5 w-10 h-10 rounded-xl bg-white border border-[#E8E8E3] shadow-2xs flex items-center justify-center"
                >
                  <Layers className="w-5 h-5 text-[#202124]" />
                </motion.div>

                {/* Center Geometric Prism / Isometric Composition */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#202124] to-[#374151] shadow-md flex items-center justify-center text-white text-xl font-bold tracking-tight">
                    <span>CM</span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#E8E8E3] text-[10px] font-mono font-medium text-[#6B7280]">
                    <span>CSE (AI & ML)</span>
                  </div>
                </div>
              </div>

              {/* Mini Interactive Widget: Currently Building */}
              <div className="w-full">
                <CurrentlyBuildingWidget />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sub-hero Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-14 mt-14 border-t border-[#E8E8E3]">
          <div className="p-4 rounded-xl bg-white/70 border border-[#E8E8E3]/60">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Primary Focus</span>
            <span className="text-base font-bold text-[#202124] mt-0.5 block">Full Stack & AI/ML</span>
          </div>
          <div className="p-4 rounded-xl bg-white/70 border border-[#E8E8E3]/60">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Core Languages</span>
            <span className="text-base font-bold text-[#202124] mt-0.5 block">C++, Python, JS</span>
          </div>
          <div className="p-4 rounded-xl bg-white/70 border border-[#E8E8E3]/60">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Academics</span>
            <span className="text-base font-bold text-[#202124] mt-0.5 block">B.Tech 2024–2028</span>
          </div>
          <div className="p-4 rounded-xl bg-white/70 border border-[#E8E8E3]/60">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Location</span>
            <span className="text-base font-bold text-[#202124] mt-0.5 block">Hyderabad, India</span>
          </div>
        </div>

      </div>
    </section>
  );
};
