import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Education & <span className="text-[#4169E1]">Qualifications</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Formal academic background emphasizing computer science foundations, algorithms, and analytical problem solving.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-6">
          {PORTFOLIO_DATA.education.map((edu, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl border border-[#E8E8E3] bg-white hover:border-[#4169E1]/40 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <h3 className="text-xl font-bold text-[#202124] tracking-tight">
                  {edu.degree}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] bg-[#FAFAF7] border border-[#E8E8E3] px-3 py-1 rounded-full w-fit">
                  <Calendar className="w-3.5 h-3.5 text-[#4169E1]" />
                  <span>{edu.period}</span>
                </span>
              </div>

              <div className="text-sm font-semibold text-[#374151] mb-3">
                {edu.institution} {edu.collaboration && <span className="text-[#6B7280] font-normal">• {edu.collaboration}</span>}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B7280] mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span>{edu.location}</span>
                </span>

                {edu.score && (
                  <span className="inline-flex items-center gap-1.5 text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Score: {edu.score}</span>
                  </span>
                )}
              </div>

              {edu.details && (
                <ul className="space-y-1.5 text-sm text-[#6B7280] pt-4 border-t border-[#E8E8E3]">
                  {edu.details.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5">
                      <span className="text-[#4169E1] font-bold mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default EducationSection;
