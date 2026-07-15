import { useEffect } from 'react';
import { Project } from '../types';
import {
  X,
  Shield,
  Eye,
  TrendingDown,
  Cpu,
  Palette,
  Trophy,
  Calendar,
  Lock,
  User,
  Github,
  ExternalLink,
  Info
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectIcon({ iconName, className = "w-16 h-16" }: { iconName: string; className?: string }) {
  switch (iconName) {
    case 'shield':
      return <Shield className={className} />;
    case 'forensics':
      return <Eye className={className} />;
    case 'churn':
      return <TrendingDown className={className} />;
    case 'iot':
      return <Cpu className={className} />;
    case 'figma':
      return <Palette className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'planner':
      return <Calendar className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'portfolio':
      return <User className={className} />;
    case 'github':
      return <Github className={className} />;
    default:
      return <Info className={className} />;
  }
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 z-[10000] flex items-center justify-center p-4 backdrop-blur-sm transition-opacity duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div className="bg-secondary border border-border-color max-w-[800px] w-full max-h-[90vh] overflow-y-auto relative rounded-lg shadow-2xl animate-[scaleIn_0.4s_ease]">
        <button
          className="absolute top-4 right-4 w-10 h-10 border border-border-color bg-transparent text-text-secondary hover:border-accent-gold hover:text-accent-gold flex items-center justify-center text-lg transition-all rounded z-10"
          onClick={onClose}
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8 border-b border-border-color">
          <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-1" id="modalType">
            {project.type}
          </div>
          <h3 id="modalTitle" className="font-serif text-2xl md:text-3.5xl font-semibold leading-tight text-text-primary">
            {project.title}
          </h3>
        </div>

        <div className="p-6 md:p-8">
          {/* Banner */}
          <div className={`h-48 rounded-lg flex items-center justify-center text-5xl mb-6 border border-border-color ${project.bgClass}`}>
            <div className="p-4 rounded-xl bg-black/20 border border-white/10 backdrop-blur-md text-accent-gold">
              <ProjectIcon iconName={project.iconName} className="w-16 h-16" />
            </div>
          </div>

          {/* Description Section */}
          <div className="mb-6">
            <div className="font-mono text-[10px] md:text-xs text-text-muted uppercase tracking-[0.15em] mb-2">
              About This Project
            </div>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed whitespace-pre-line">
              {project.desc}
            </p>
          </div>

          {/* Tags Section */}
          <div className="mb-8">
            <div className="font-mono text-[10px] md:text-xs text-text-muted uppercase tracking-[0.15em] mb-2">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="font-mono text-[11px] px-3 py-1 bg-primary border border-border-color text-text-secondary rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-border-color">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-text-primary hover:text-accent-gold border border-border-color hover:border-accent-gold transition-all duration-300 rounded"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-[#090d16] bg-accent-gold hover:bg-accent-gold-light transition-all duration-300 rounded font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
