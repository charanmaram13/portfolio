import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, ExternalLink, Github, Sparkles, 
  CheckCircle2, AlertCircle, X, ArrowUpRight, 
  Workflow 
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { soundEngine } from '../utils/audioEngine';

const PROJECT_PIPELINES: Record<string, { step: string; desc: string }[]> = {
  'concept-quiz-ai': [
    { step: 'Topic & Depth Ingestion', desc: 'Parses learner conceptual subject targets' },
    { step: 'Gemma 4 Inference', desc: 'Evaluates cognitive levels & higher-order reasoning' },
    { step: 'Adaptive Question Synth', desc: 'Synthesizes concept questions & diagnostic distractors' },
    { step: 'Mastery Feedback', desc: 'Real-time adaptive difficulty & misconception metrics' },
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
  'sls-jewellers': [
    { step: 'Product Discovery UI', desc: 'Curated jewellery collections & responsive browsing' },
    { step: 'Cart & Order Manager', desc: 'Dynamic shopping cart with persistent state' },
    { step: 'WhatsApp API Bridge', desc: 'Direct product card sharing for client inquiries' },
    { step: 'Inventory & Express API', desc: 'Scalable MongoDB document store and backend services' },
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
        return 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300';
      case 'In Progress':
        return 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300';
      case 'Prototype':
        return 'bg-blue-950/70 border-blue-500/40 text-blue-300';
      case 'Hackathon Project':
        return 'bg-purple-950/70 border-purple-500/40 text-purple-300';
      default:
        return 'bg-slate-900 border-slate-700 text-slate-300';
    }
  };

  const handleSelectProject = (project: Project) => {
    soundEngine.playBeep(1100, 0.04);
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-24 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans">
            A selection of AI platforms, full-stack web applications, and environmental monitoring systems built by Charan Maram.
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 ${
                  activeCategoryFilter === cat
                    ? 'bg-cyan-500 text-black font-semibold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Reusable Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={handleSelectProject}
            />
          ))}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl scrollbar-thin scrollbar-thumb-slate-800"
              >
                {/* Close Button */}
                <button
                  onClick={() => {
                    soundEngine.playBeep(700, 0.04);
                    setSelectedProject(null);
                  }}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition"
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
                  <p className="text-sm font-sans text-slate-300">
                    {selectedProject.tagline}
                  </p>
                </div>

                {/* Problem vs Solution Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                    <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Problem Statement</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                    <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Solution</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture Pipeline Flowchart */}
                {PROJECT_PIPELINES[selectedProject.id] && (
                  <div className="mb-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Workflow className="w-4 h-4 text-cyan-400" />
                      <span>Architecture & Dataflow</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {PROJECT_PIPELINES[selectedProject.id].map((pipe, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3 rounded-lg bg-slate-950 border border-slate-850 flex flex-col justify-between"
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
                <div className="mb-6 p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Key Features</span>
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
                    Technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Action Links (Only displayed if verified and available) */}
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
                        className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-200 flex items-center gap-2 transition"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs flex items-center gap-2 transition shadow-sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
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
