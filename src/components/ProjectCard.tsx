import React from 'react';
import { Github, ArrowUpRight, Sparkles, FolderGit2 } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  // Category accent styles
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'AI / Machine Learning':
        return 'bg-blue-50 text-[#4169E1] border-blue-100';
      case 'Environmental AI':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'FinTech':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      default:
        return 'bg-purple-50 text-purple-700 border-purple-100';
    }
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#E8E8E3] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4169E1]/40 hover:shadow-md">
      <div>
        {/* Top Header: Category & Status */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getCategoryBadge(project.category)}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
            {project.category}
          </span>
          <span className="text-[11px] font-medium text-[#6B7280] bg-[#FAFAF7] px-2.5 py-0.5 rounded-md border border-[#E8E8E3]">
            {project.status}
          </span>
        </div>

        {/* Project Title */}
        <h3
          onClick={() => onSelect?.(project)}
          className="mb-2 text-xl font-bold text-[#202124] transition-colors duration-200 group-hover:text-[#4169E1] cursor-pointer tracking-tight"
        >
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="mb-5 text-sm leading-relaxed text-[#6B7280]">
          {project.tagline}
        </p>

        {/* Technology Pills */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-[#E8E8E3] bg-[#FAFAF7] px-2.5 py-1 text-xs text-[#374151] font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="flex items-center justify-between border-t border-[#E8E8E3] pt-4 mt-auto">
        {/* Links Area */}
        <div className="flex items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Live Demo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4169E1] hover:text-blue-800 transition-colors duration-200"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub Repository`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202124] hover:text-[#4169E1] transition-colors duration-200"
            >
              <Github className="h-3.5 w-3.5 text-[#6B7280]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-[#6B7280]" />
            </a>
          )}
        </div>

        {/* Optional View Details trigger if modal is hooked */}
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-medium text-[#6B7280] hover:text-[#202124] transition-colors"
          >
            Details ↗
          </button>
        )}
      </div>
    </div>
  );
};
export default ProjectCard;
