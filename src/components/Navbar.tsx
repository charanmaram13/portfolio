import React, { useState, useEffect } from 'react';
import { Menu, X, Github, FileText, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Hackathons', href: '#hackathons' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FAFAF7]/90 backdrop-blur-md border-b border-[#E8E8E3] shadow-sm'
          : 'bg-[#FAFAF7]/60 backdrop-blur-xs'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Name */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#4169E1] group-hover:scale-125 transition-transform" />
          <span className="font-bold text-base tracking-wider uppercase text-[#202124] group-hover:text-[#4169E1] transition-colors">
            CHARAN MARAM
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B7280]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#202124] transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-[#4169E1] after:absolute after:bottom-0 after:left-0 after:transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Status Indicator & Actions */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Available for opportunities badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for opportunities</span>
          </div>

          <a
            href={PORTFOLIO_DATA.brand.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-lg text-[#6B7280] hover:text-[#202124] hover:bg-white border border-transparent hover:border-[#E8E8E3] transition"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResume}
            className="px-3.5 py-1.5 rounded-lg border border-[#E8E8E3] hover:border-[#4169E1] bg-white hover:bg-blue-50/50 text-xs font-medium text-[#202124] transition inline-flex items-center gap-1.5 shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-[#4169E1]" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg text-[#6B7280] hover:text-[#202124] hover:bg-white border border-transparent hover:border-[#E8E8E3] transition"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E8E8E3] px-6 py-6 space-y-4 shadow-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 mb-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Available for opportunities</span>
          </div>
          
          <nav className="flex flex-col space-y-3 text-sm font-medium text-[#6B7280]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#4169E1] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E8E8E3] flex items-center justify-between">
            <a
              href={PORTFOLIO_DATA.brand.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#202124]"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#4169E1] text-white text-xs font-medium"
            >
              View Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
