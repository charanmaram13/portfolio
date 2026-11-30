import React from 'react';
import { ArrowUp, Github, Linkedin, Code, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E8E8E3] bg-white py-12 text-[#6B7280]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E8E8E3]">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4169E1]" />
              <span className="text-base font-bold text-[#202124] tracking-wider uppercase block">
                CHARAN MARAM
              </span>
            </div>
            <span className="text-xs text-[#6B7280] mt-1 block">
              {PORTFOLIO_DATA.brand.headline}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO_DATA.brand.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] hover:border-[#6B7280]/40 transition shadow-2xs"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.brand.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#0A66C2] hover:border-[#0A66C2]/40 transition shadow-2xs"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.brand.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#D97706] hover:border-[#D97706]/40 transition shadow-2xs"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.brand.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#4169E1] hover:border-[#4169E1]/40 transition shadow-2xs"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] hover:border-[#202124] transition ml-2 shadow-2xs"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B7280]">
          <div>
            © {new Date().getFullYear()} Charan Maram. All rights reserved.
          </div>
          <div className="mt-2 sm:mt-0 font-medium">
            Designed & built with modern React, TypeScript & Tailwind CSS
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
