import React from 'react';
import { Compass, Lightbulb, Target, Rocket } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const InterestsSection: React.FC = () => {
  return (
    <section id="interests" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>DRIVE & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            What Keeps Me <span className="text-[#4169E1]">Curious</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            The intersection of engineering rigor, creative problem-solving, and building products with lasting utility.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.interests.map((item, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl border border-[#E8E8E3] bg-white hover:border-[#4169E1]/40 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-[#202124] tracking-tight mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote Statement */}
        <div className="mt-8 p-7 rounded-2xl border border-[#E8E8E3] bg-white text-sm text-[#374151] leading-relaxed flex items-center justify-between flex-wrap gap-4 shadow-2xs">
          <p className="max-w-2xl font-medium italic text-base text-[#202124]">
            "I believe the most meaningful products emerge when deep technical foundations meet genuine empathy for everyday user problems."
          </p>
          <span className="text-xs font-semibold text-[#6B7280] bg-[#FAFAF7] border border-[#E8E8E3] px-3 py-1 rounded-full">
            Charan Maram · Hyderabad
          </span>
        </div>

      </div>
    </section>
  );
};
export default InterestsSection;
