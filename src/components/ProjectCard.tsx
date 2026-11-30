import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div className="group relative flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900/90 hover:shadow-xl hover:shadow-cyan-950/20">
      <div>
        {/* Top metadata */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            {project.category}
          </span>
          <span className="rounded-full border border-slate-700/60 bg-slate-800/60 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelect?.(project)}
          className="mb-2 text-lg font-bold text-white transition-colors duration-200 group-hover:text-cyan-400 cursor-pointer"
        >
          {project.title}
        </h3>

        {/* Description / Tagline */}
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          {project.tagline}
        </p>

        {/* Tech Stack Pills */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action Links */}
      <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
        {/* Links Area */}
        <div className="flex items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Live Demo`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 transition-colors duration-200 hover:text-cyan-300 hover:underline"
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
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:text-white hover:underline"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-slate-500" />
            </a>
          )}
        </div>

        {/* Optional View Details button if onSelect provided */}
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-mono text-slate-400 transition-colors hover:text-cyan-400"
          >
            Details ↗
          </button>
        )}
      </div>
    </div>
  );
};
