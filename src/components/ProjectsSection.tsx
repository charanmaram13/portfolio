import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, ExternalLink, Github, Sparkles, 
  CheckCircle2, AlertCircle, X, ArrowUpRight, 
  Workflow 
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

const PROJECT_PIPELINES: Record<string, { step: string; desc: string }[]> = {
  'concept-quiz-ai': [
    { step: 'Topic & Depth Ingestion', desc: 'Parses learner conceptual subject targets' },
    { step: 'Gemma Inference', desc: 'Evaluates cognitive levels & higher-order reasoning' },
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
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'In Progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Prototype':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Hackathon Project':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-24 border-t border-[#E8E8E3] bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#4169E1] mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202124] tracking-tight">
            Crafted with <span className="text-[#4169E1]">Code & Purpose</span>
          </h2>
          <p className="mt-3 text-base text-[#6B7280]">
            Six focused projects spanning adaptive AI, environmental satellite monitoring, fintech, and modern full-stack web platforms.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  activeCategoryFilter === cat
                    ? 'bg-[#202124] text-white shadow-xs'
                    : 'bg-white border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] hover:border-[#6B7280]/40'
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
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8E8E3] rounded-3xl p-6 sm:p-8 shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 p-2 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] text-[#6B7280] hover:text-[#202124] hover:bg-slate-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="space-y-2 mb-6 pr-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#4169E1] uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <span className={`text-xs font-medium px-3 py-0.5 rounded-full border ${getStatusBadge(selectedProject.status)}`}>
                      {selectedProject.status}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    {selectedProject.tagline}
                  </p>
                </div>

                {/* Problem vs Solution Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E3]">
                    <h5 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                      <span>Problem Statement</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-[#202124] leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E3]">
                    <h5 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#4169E1]" />
                      <span>Solution</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-[#202124] leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture Pipeline Flowchart */}
                {PROJECT_PIPELINES[selectedProject.id] && (
                  <div className="mb-6 p-5 rounded-2xl bg-white border border-[#E8E8E3]">
                    <h5 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Workflow className="w-4 h-4 text-[#4169E1]" />
                      <span>Architecture & Dataflow</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {PROJECT_PIPELINES[selectedProject.id].map((pipe, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3.5 rounded-xl bg-[#FAFAF7] border border-[#E8E8E3] flex flex-col justify-between"
                        >
                          <div className="text-[10px] font-mono text-[#4169E1] font-bold mb-1">
                            STAGE 0{pIdx + 1}
                          </div>
                          <div className="text-xs font-bold text-[#202124] mb-1">
                            {pipe.step}
                          </div>
                          <div className="text-[11px] text-[#6B7280] leading-tight">
                            {pipe.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features List */}
                <div className="mb-6 p-5 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E3]">
                  <h5 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Key Features</span>
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#202124]">
                    {selectedProject.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-[#4169E1] mt-0.5">▸</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Stack */}
                <div className="mb-6">
                  <h5 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">
                    Technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-white border border-[#E8E8E3] text-xs font-medium text-[#374151]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Action Links (Only displayed if verified and available) */}
                <div className="pt-5 border-t border-[#E8E8E3] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#6B7280]">
                    Status: <span className="text-[#202124] font-semibold">{selectedProject.status}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-[#E8E8E3] text-xs font-semibold text-[#202124] flex items-center gap-2 transition"
                      >
                        <Github className="w-4 h-4 text-[#6B7280]" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-[#4169E1] hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2 transition shadow-xs"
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
export default ProjectsSection;
