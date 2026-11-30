import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.brand.resumeUrl;
    link.download = `Charan_Maram_Resume.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8E8E3] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#202124]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#E8E8E3]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#4169E1]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#202124]">
                  Charan Maram — Resume
                </h3>
                <span className="text-xs text-[#6B7280]">
                  Full Stack Developer · Applied AI/ML
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="px-4 py-2 rounded-xl bg-[#4169E1] hover:bg-blue-700 text-white font-semibold text-xs transition inline-flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                onClick={onClose}
                aria-label="Close"
                className="p-2 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="space-y-6 text-sm">
            
            {/* Header info */}
            <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E3] flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-[#202124] tracking-tight">
                  CHARAN MARAM
                </h2>
                <p className="text-xs font-semibold text-[#4169E1] mt-0.5">
                  {PORTFOLIO_DATA.brand.subheadline}
                </p>
              </div>

              <div className="text-xs text-[#6B7280] sm:text-right space-y-1">
                <p>{PORTFOLIO_DATA.brand.location}</p>
                <p className="font-semibold text-[#202124]">{PORTFOLIO_DATA.brand.email}</p>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4169E1] mb-3 flex items-center gap-1.5 pb-1 border-b border-[#E8E8E3]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </h4>
              <div className="space-y-3">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                    <div className="flex flex-wrap justify-between items-baseline mb-1">
                      <span className="font-bold text-[#202124]">{edu.degree}</span>
                      <span className="text-xs text-[#6B7280]">{edu.period}</span>
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      {edu.institution} {edu.collaboration && `• ${edu.collaboration}`}
                    </div>
                    {edu.score && (
                      <div className="text-xs font-semibold text-emerald-700 mt-1">
                        Academic Score: {edu.score}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4169E1] mb-3 flex items-center gap-1.5 pb-1 border-b border-[#E8E8E3]">
                <Code2 className="w-3.5 h-3.5" />
                <span>Technical Skills</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                  <span className="text-[#202124] font-bold block mb-1">Core Languages:</span>
                  <span className="text-[#6B7280]">C++, Python (Algorithms, Problem Solving, Scripting)</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                  <span className="text-[#202124] font-bold block mb-1">Web Languages & Frontend:</span>
                  <span className="text-[#6B7280]">JavaScript, C, React.js, HTML5, CSS3, Tailwind CSS</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                  <span className="text-[#202124] font-bold block mb-1">Backend & Databases:</span>
                  <span className="text-[#6B7280]">Node.js, Express.js, REST APIs, SQL, MongoDB</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                  <span className="text-[#202124] font-bold block mb-1">Tools & Focus:</span>
                  <span className="text-[#6B7280]">Git, GitHub, Machine Learning, LeetCode (DSA)</span>
                </div>
              </div>
            </div>

            {/* Featured Projects Highlight */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4169E1] mb-3 flex items-center gap-1.5 pb-1 border-b border-[#E8E8E3]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Projects</span>
              </h4>
              <div className="space-y-3">
                {PORTFOLIO_DATA.projects.map((p) => (
                  <div key={p.id} className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3]">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-bold text-[#202124]">{p.title}</span>
                      <span className="text-xs text-[#6B7280]">{p.status}</span>
                    </div>
                    <p className="text-xs text-[#6B7280] mb-1.5">{p.tagline}</p>
                    <div className="text-xs text-[#374151]">
                      Tech: {p.technologies.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer note */}
          <div className="mt-8 pt-4 border-t border-[#E8E8E3] flex items-center justify-between text-xs text-[#6B7280]">
            <span>Path: {PORTFOLIO_DATA.brand.resumeUrl}</span>
            <button
              onClick={handleDownload}
              className="text-[#4169E1] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>Download PDF File</span>
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
export default ResumeModal;
