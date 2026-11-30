import React from 'react';
import { Trophy, Calendar, Users, Award, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const HackathonsSection: React.FC = () => {
  return (
    <section id="hackathons" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>HACKATHONS & SPRINTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Competitive <span className="text-[#4169E1]">Builds</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Rapid prototyping, high-pressure problem solving, and building working software within strict timeframes.
          </p>
        </div>

        {/* Hackathon Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.hackathons.map((hack) => (
            <div
              key={hack.id}
              className="p-7 rounded-2xl border border-[#E8E8E3] bg-white hover:border-[#4169E1]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#6B7280] mb-3">
                  <span className="inline-flex items-center gap-1.5 font-medium bg-[#FAFAF7] px-2.5 py-1 rounded-md border border-[#E8E8E3]">
                    <Calendar className="w-3.5 h-3.5 text-[#4169E1]" />
                    <span>{hack.period}</span>
                  </span>
                  <span className="font-medium text-[#6B7280]">{hack.role}</span>
                </div>

                <h3 className="text-xl font-bold text-[#202124] tracking-tight mb-1">
                  {hack.title}
                </h3>

                <p className="text-xs font-semibold text-[#4169E1] mb-3">
                  Project: {hack.project}
                </p>

                <p className="text-sm text-[#6B7280] leading-relaxed mb-4">
                  {hack.description}
                </p>

                {hack.highlight && (
                  <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-[#202124] mb-4">
                    <span className="text-[#4169E1] block text-[11px] font-bold uppercase mb-0.5 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Highlight
                    </span>
                    {hack.highlight}
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E8E8E3]">
                {hack.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-[#FAFAF7] text-[#374151] border border-[#E8E8E3]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default HackathonsSection;
