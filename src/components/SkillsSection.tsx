import React, { useState } from 'react';
import { Terminal, Cpu, Code2, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <section id="skills" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Skills & <span className="text-[#4169E1]">Technologies</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Core languages, frameworks, databases, and problem-solving disciplines I rely on to build resilient systems.
          </p>
        </div>

        {/* Primary Strengths Highlight Banner */}
        <div className="mb-10 p-6 sm:p-7 rounded-2xl border border-blue-200 bg-blue-50/60 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4169E1] block">
              Core Language Foundations
            </span>
            <p className="text-sm sm:text-base text-[#202124]">
              <strong className="font-bold text-[#202124]">C++</strong> for Data Structures, Algorithms & LeetCode · <strong className="font-bold text-[#202124]">Python</strong> for Machine Learning & Scripting.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-lg bg-[#4169E1] text-white font-mono font-bold text-xs shadow-xs">
              C++
            </span>
            <span className="px-3.5 py-1.5 rounded-lg bg-[#202124] text-white font-mono font-bold text-xs shadow-xs">
              Python
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-[#E8E8E3] pb-4">
          {PORTFOLIO_DATA.skills.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                selectedCategory === idx
                  ? 'bg-[#202124] text-white font-semibold shadow-xs'
                  : 'bg-white border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] hover:border-[#6B7280]/40'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Active Category Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PORTFOLIO_DATA.skills[selectedCategory].skills.map((skill, sIdx) => (
            <div
              key={sIdx}
              className="p-6 rounded-2xl border border-[#E8E8E3] bg-white hover:border-[#4169E1]/40 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-base font-bold text-[#202124] flex items-center gap-2">
                  <span>{skill.name}</span>
                  {skill.isHighlight && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-[#4169E1] border border-blue-200">
                      Core
                    </span>
                  )}
                </h4>
                <span className="text-xs font-medium text-[#6B7280] bg-[#FAFAF7] border border-[#E8E8E3] px-2.5 py-0.5 rounded-md">
                  {skill.level}
                </span>
              </div>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default SkillsSection;
