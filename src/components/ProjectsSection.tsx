import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, ExternalLink, Github, Sparkles, 
  Layers, CheckCircle2, AlertCircle, X, ChevronRight, Cpu, 
  Workflow, ArrowRight 
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { soundEngine } from '../utils/audioEngine';

const PROJECT_PIPELINES: Record<string, { step: string; desc: string }[]> = {
  'concept-quiz-ai': [
    { step: 'Topic & Depth Ingestion', desc: 'Parses learner conceptual subject targets' },
    { step: 'Gemma 4 Inference', desc: 'Evaluates cognitive levels & higher-order reasoning' },
    { step: 'Adaptive Question Synth', desc: 'Synthesizes concept questions & diagnostic distractors' },
    { step: 'Mastery Feedback', desc: 'Real-time adaptive difficulty & misconception metrics' },
  ],
  'preppilot-ai': [
    { step: 'Exam Profile Input', desc: 'Target exam curriculum & coding requirements' },
    { step: 'Topic Research Pipeline', desc: 'Synthesizes distilled notes & reference guides' },
    { step: 'LeetCode API Sync', desc: 'Synchronizes problem sets & practice tracking' },
    { step: 'Diagnostic Assessment', desc: 'Automated test generation & readiness score' },
  ],
  'digital-wellbeing-analyzer': [
    { step: 'Usage Log Capture', desc: 'Extracts daily/weekly screen-time activity' },
    { step: 'Category Classification', desc: 'Clusters usage patterns by app domains' },
    { step: 'AI Risk Engine', desc: 'Detects context-switching fatigue & habit loops' },
    { step: 'Wellbeing Recommendations', desc: 'Actionable intervention schedules' },
  ],
  'aquamind': [
    { step: 'Sentinel-2 Satellite Feed', desc: 'Retrieves multispectral imagery via Sentinel API' },
    { step: 'NDWI Processing', desc: 'Computes Normalized Difference Water Index surface area' },
    { step: 'Fluctuation Surveillance', desc: 'Detects seasonal desiccation & reservoir loss' },
    { step: 'Rural Alert Dispatch', desc: 'Environmental telemetry for regional water security' },
  ],
  'vibhav-fashions': [
    { step: 'Client Catalog UI', desc: 'High-speed React storefront for men & kids' },
    { step: 'Express API Gateway', desc: 'REST routing, cart controllers & order checkout' },
    { step: 'MongoDB Cluster', desc: 'Indexed product documents, collections & orders' },
    { step: 'Fulfillment Flow', desc: 'Inventory tracking & state synchronization' },
  ],
  'rupee-radar': [
    { step: 'Document Ingestion', desc: 'Bank statement parsing & transaction extraction' },
    { step: 'Expense Categorizer', desc: 'Automated classification of UPI & recurring payments' },
    { step: 'EMI & SIP Radar', desc: 'Dedicated calendar tracking for loans & investments' },
    { step: 'Wealth Forecast', desc: 'Intelligent budget enforcement & cash-flow metrics' },
  ],
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  const categories = ['All', 'AI / Machine Learning', 'Environmental AI', 'FinTech', 'Web Applications'];

  const filteredProjects = activeCategoryFilter === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === activeCategoryFilter);

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-950/80 border-green-500/50 text-green-300';
      case 'In Progress':
        return 'bg-cyan-950/80 border-cyan-400 text-cyan-300 animate-pulse';
      case 'Prototype':
        return 'bg-blue-950/80 border-blue-400/50 text-blue-300';
      case 'Hackathon Project':
        return 'bg-purple-950/80 border-purple-400/50 text-purple-300';
      default:
        return 'bg-slate-900 border-slate-700 text-slate-300';
    }
  };

  return (
    <section id="projects" className="relative py-24 border-t border-cyan-500/10">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>PORTFOLIO EXHIBITION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-cyan-400">Innovations</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            Interactive holographic displays of Charan's AI systems, full-stack applications, and real-world tools.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundEngine.playBeep(900, 0.03);
                  setActiveCategoryFilter(cat);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                  activeCategoryFilter === cat
                    ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => {
                soundEngine.playBeep(1100, 0.04);
                setSelectedProject(project);
              }}
              className="group rounded-2xl bg-slate-950/80 border border-cyan-500/20 hover:border-cyan-400/80 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.18)] hover:-translate-y-1 cursor-pointer relative overflow-hidden backdrop-blur-md"
            >
              <div 
                className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition"
                style={{ backgroundColor: project.accentColor }}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${getStatusBadge(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition duration-300 mb-2 flex items-center justify-between">
                  <span>{project.title}</span>
                  <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    ↗
                  </span>
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 mb-4 font-sans leading-relaxed">
                  {project.tagline}
                </p>

                {project.modelOrIntegration && (
                  <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900/90 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>{project.modelOrIntegration}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-900">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-cyan-400 group-hover:underline">
                  <span>Inspect Architecture</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Holographic Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-950 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.25)] scrollbar-thin scrollbar-thumb-cyan-500/20"
              >
                {/* Close Button */}
                <button
                  onClick={() => {
                    soundEngine.playBeep(700, 0.04);
                    setSelectedProject(null);
                  }}
                  className="absolute top-5 right-5 p-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-red-400 transition"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="space-y-2 mb-6 pr-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <span className={`text-xs font-mono px-3 py-0.5 rounded-full border ${getStatusBadge(selectedProject.status)}`}>
                      {selectedProject.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm font-mono text-cyan-300">
                    "{selectedProject.tagline}"
                  </p>
                </div>

                {/* Problem vs Solution Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-red-500/20">
                    <h5 className="text-xs font-mono text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Problem Statement</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/80 border border-cyan-500/20">
                    <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Engineered Solution</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture Pipeline Flowchart */}
                {PROJECT_PIPELINES[selectedProject.id] && (
                  <div className="mb-6 p-4 rounded-xl bg-slate-900/70 border border-cyan-500/30">
                    <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Workflow className="w-4 h-4" />
                      <span>Engineered Architecture & Data Pipeline</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {PROJECT_PIPELINES[selectedProject.id].map((pipe, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex flex-col justify-between relative group hover:border-cyan-400/50 transition"
                        >
                          <div className="text-[10px] font-mono text-cyan-400 font-bold mb-1">
                            STAGE 0{pIdx + 1}
                          </div>
                          <div className="text-xs font-bold text-white mb-1">
                            {pipe.step}
                          </div>
                          <div className="text-[11px] text-slate-400 font-sans leading-tight">
                            {pipe.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features List */}
                <div className="mb-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Key Architectural Features</span>
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-sans">
                    {selectedProject.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">▸</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Stack */}
                <div className="mb-6">
                  <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Technologies & Libraries
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 text-xs font-mono text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Action Links */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono text-slate-500">
                    STATUS: <span className="text-slate-300 font-semibold">{selectedProject.status}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-200 hover:text-cyan-300 flex items-center gap-2 transition"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs font-mono flex items-center gap-2 transition shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-slate-500 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
                        Deployment in staging pipeline
                      </span>
                    )}
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
