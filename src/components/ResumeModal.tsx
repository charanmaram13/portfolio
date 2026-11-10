import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, GraduationCap, Code2, Sparkles, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    soundEngine.playSuccess();
    // In production, downloads the configured PDF path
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-slate-950 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.2)] scrollbar-thin scrollbar-thumb-cyan-500/20 text-slate-200"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-cyan-500/20">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Charan Maram — Curriculum Vitae
                </h3>
                <span className="text-xs font-mono text-cyan-300">
                  Verified Academic & Technical Dossier
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs font-mono tracking-wider uppercase transition flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playBeep(700, 0.04);
                  onClose();
                }}
                className="p-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-red-400 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="space-y-6 text-sm font-sans">
            
            {/* Header info */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="font-display text-2xl font-black text-white">
                  CHARAN MARAM
                </h2>
                <p className="text-xs font-mono text-cyan-400 mt-0.5">
                  Creative Innovator • Full Stack Developer • AI Enthusiast
                </p>
              </div>

              <div className="text-xs font-mono text-slate-400 text-right space-y-1">
                <p>Hyderabad, Telangana, India</p>
                <p className="text-cyan-300">{PORTFOLIO_DATA.brand.email}</p>
                <p>github.com/charanmaram13</p>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <h4 className="font-display text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2 pb-1 border-b border-cyan-500/20">
                <GraduationCap className="w-4 h-4" />
                <span>Education Background</span>
              </h4>
              <div className="space-y-3">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80">
                    <div className="flex flex-wrap justify-between items-baseline mb-1">
                      <span className="font-bold text-white">{edu.degree}</span>
                      <span className="text-xs font-mono text-cyan-400">{edu.period}</span>
                    </div>
                    <div className="text-xs font-mono text-slate-300">
                      {edu.institution} {edu.collaboration && `• ${edu.collaboration}`}
                    </div>
                    {edu.score && (
                      <div className="text-xs font-mono text-blue-300 mt-1">
                        Academic Score: {edu.score}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Section */}
            <div>
              <h4 className="font-display text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2 pb-1 border-b border-cyan-500/20">
                <Code2 className="w-4 h-4" />
                <span>Technical Skills Matrix</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="text-cyan-300 font-semibold block mb-1">Strongest Languages:</span>
                  <span className="text-white">C++, Python (Core Mastery, Algorithms, Problem Solving)</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-1">Web Languages:</span>
                  <span className="text-white">JavaScript, C, HTML5, CSS3</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-1">Frameworks & Backend:</span>
                  <span className="text-white">React.js, Node.js, Express.js, REST APIs</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-1">Databases & Tools:</span>
                  <span className="text-white">SQL, MongoDB, Git, GitHub</span>
                </div>
              </div>
            </div>

            {/* Featured Projects Highlight */}
            <div>
              <h4 className="font-display text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2 pb-1 border-b border-cyan-500/20">
                <Sparkles className="w-4 h-4" />
                <span>Featured Technical Projects</span>
              </h4>
              <div className="space-y-3">
                {PORTFOLIO_DATA.projects.map((p) => (
                  <div key={p.id} className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-bold text-white">{p.title}</span>
                      <span className="text-[11px] font-mono text-cyan-400">{p.status}</span>
                    </div>
                    <p className="text-xs text-slate-300 mb-2 font-sans">{p.tagline}</p>
                    <div className="text-[11px] font-mono text-slate-400">
                      Tech: {p.technologies.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hackathons Section */}
            <div>
              <h4 className="font-display text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2 pb-1 border-b border-cyan-500/20">
                <span>Hackathon Highlights</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300 font-sans">
                <li>• <strong>Build for Telangana Hackathon</strong>: AquaMind — Rural water body monitoring via Sentinel satellite data.</li>
                <li>• <strong>Srujana 2026</strong>: Rupee Radar — AI-powered personal finance & statement intelligence.</li>
                <li>• <strong>Hack With Hyderabad 3.0</strong>: Intensive prototyping and collaborative engineering.</li>
              </ul>
            </div>

          </div>

          {/* Footer config notice */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Configurable path: {PORTFOLIO_DATA.brand.resumeUrl}</span>
            <button
              onClick={handleDownload}
              className="text-cyan-400 hover:underline flex items-center gap-1"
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

