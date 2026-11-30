import React from 'react';
import { MapPin, Code, Target, Sparkles, BookOpen, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <User className="w-3.5 h-3.5" />
            <span>BACKGROUND & DRIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Curious Learner, <span className="text-[#4169E1]">Hands-On Builder</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            A glimpse into my background, problem-solving journey, and technical philosophy.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Story Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E8E8E3] rounded-3xl p-7 sm:p-9 shadow-xs space-y-5 text-base sm:text-lg text-[#374151] leading-relaxed">
              <p>
                I am an engineering undergraduate specializing in <strong className="text-[#202124] font-semibold">Artificial Intelligence and Machine Learning</strong> at NIAT Hyderabad in collaboration with Chaitanya (Deemed to be University).
              </p>
              <p>
                My journey into programming began with algorithmic problem solving in <span className="font-semibold text-[#202124]">C++</span> and <span className="font-semibold text-[#202124]">Python</span>. I enjoy breaking down complex logic, optimizing runtime with efficient data structures, and translating concepts into practical full-stack web applications using React, Node.js, and modern APIs.
              </p>
              <p className="text-[#6B7280] text-base">
                Beyond coursework, I actively participate in hackathons, explore satellite data APIs (such as AquaMind for rural lake tracking), and prototype consumer-friendly applications like SLS Jewellers and Rupee Radar. I build software that is dependable, simple to use, and solves genuine needs.
              </p>
            </div>

            {/* Core Philosophy Callout */}
            <div className="p-6 rounded-2xl bg-white border border-[#E8E8E3] shadow-2xs">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4169E1] block mb-1">
                Engineering Philosophy
              </span>
              <p className="text-base font-medium text-[#202124] italic">
                "The most rewarding part of writing code is taking an ambiguous challenge and turning it into something that works cleanly, reliably, and intuitively."
              </p>
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Facts Card */}
            <div className="p-7 rounded-3xl border border-[#E8E8E3] bg-white shadow-xs space-y-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Quick Facts
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-blue-50 border border-blue-100 text-[#4169E1] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[#202124] font-semibold">Hyderabad, Telangana</span>
                    <span className="text-xs text-[#6B7280]">Hometown: Vinukonda, Andhra Pradesh</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 shrink-0">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[#202124] font-semibold">Core Strengths</span>
                    <span className="text-xs text-[#6B7280]">C++, Python, React, Node.js, Express, SQL</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[#202124] font-semibold">Primary Interests</span>
                    <span className="text-xs text-[#6B7280]">Applied AI/ML, Full Stack Engineering, Startups</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-purple-50 border border-purple-100 text-purple-700 shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[#202124] font-semibold">Academic Merit</span>
                    <span className="text-xs text-[#6B7280]">958/1000 Intermediate · 548/600 Class 10</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stat Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#E8E8E3] shadow-2xs text-center">
                <div className="text-3xl font-extrabold text-[#202124]">6+</div>
                <div className="text-xs font-medium text-[#6B7280] mt-1">Projects Built</div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E8E8E3] shadow-2xs text-center">
                <div className="text-3xl font-extrabold text-[#4169E1]">3+</div>
                <div className="text-xs font-medium text-[#6B7280] mt-1">Hackathons</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default AboutSection;
