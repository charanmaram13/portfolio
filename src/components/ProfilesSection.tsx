import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Code, ArrowUpRight, Globe } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ProfilesSection: React.FC = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  const profiles = [
    {
      name: 'GitHub',
      handle: `@${PORTFOLIO_DATA.brand.socials.github.split('/').pop()}`,
      url: PORTFOLIO_DATA.brand.socials.github,
      description: 'Open-source repositories, full-stack web applications, and experiment code.',
      icon: <Github className="w-5 h-5 text-[#202124]" />,
      stat: stats?.github?.repos ? `${stats.github.repos} Public Repositories` : 'Active Code Repositories',
    },
    {
      name: 'LinkedIn',
      handle: 'Charan Maram',
      url: PORTFOLIO_DATA.brand.socials.linkedin,
      description: 'Professional updates, engineering networking, and university milestones.',
      icon: <Linkedin className="w-5 h-5 text-[#0A66C2]" />,
      stat: 'Connect & Inquire',
    },
    {
      name: 'LeetCode',
      handle: `@${PORTFOLIO_DATA.brand.socials.leetcode.split('/')[4] || 'charanmaram'}`,
      url: PORTFOLIO_DATA.brand.socials.leetcode,
      description: 'Data Structures and Algorithms practice in C++ with focus on efficiency.',
      icon: <Code className="w-5 h-5 text-[#D97706]" />,
      stat: 'Active Problem Solver',
    },
  ];

  return (
    <section id="profiles" className="py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <Globe className="w-3.5 h-3.5" />
            <span>ONLINE CHANNELS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Developer <span className="text-[#4169E1]">Profiles</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Inspect my code repositories, competitive programming logs, and professional journey across platforms.
          </p>
        </div>

        {/* 3 Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profiles.map((p, idx) => (
            <a
              key={idx}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-2xl border border-[#E8E8E3] bg-white hover:border-[#4169E1]/40 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] flex items-center justify-center">
                    {p.icon}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#4169E1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="text-xl font-bold text-[#202124] group-hover:text-[#4169E1] transition-colors mb-1 tracking-tight">
                  {p.name}
                </h3>
                <p className="text-xs font-mono text-[#6B7280] mb-3">
                  {p.handle}
                </p>

                <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                  {p.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E8E3] text-xs font-semibold text-[#202124] flex items-center justify-between">
                <span>{p.stat}</span>
                <span className="text-[#4169E1]">Visit ↗</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
export default ProfilesSection;
