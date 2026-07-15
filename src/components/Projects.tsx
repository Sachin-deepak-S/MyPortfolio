import { useState, useMemo } from 'react';
import { Search, ExternalLink, Github, ZoomIn } from 'lucide-react';
import { Project } from '../types';
import { projectsData } from '../data';
import { ProjectIcon } from './ProjectModal';

interface ProjectsProps {
  onOpenProjectDetails: (project: Project) => void;
}

export default function Projects({ onOpenProjectDetails }: ProjectsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'fullstack' | 'ui' | 'ai'>('all');
  const [expanded, setExpanded] = useState(false);

  const filters = [
    { key: 'all' as const, label: 'All' },
    { key: 'fullstack' as const, label: 'Full Stack' },
    { key: 'ui' as const, label: 'UI / UX' },
    { key: 'ai' as const, label: 'AI / ML' },
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      // Category Match
      const matchesFilter = activeFilter === 'all' || project.category.includes(activeFilter);

      // Search Query Match (title, type, tags)
      const lowercaseQuery = searchQuery.toLowerCase().trim();
      if (!lowercaseQuery) return matchesFilter;

      const titleMatch = project.title.toLowerCase().includes(lowercaseQuery);
      const typeMatch = project.type.toLowerCase().includes(lowercaseQuery);
      const tagsMatch = project.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery));

      return matchesFilter && (titleMatch || typeMatch || tagsMatch);
    });
  }, [searchQuery, activeFilter]);

  // Determine which projects to actually show
  const displayedProjects = useMemo(() => {
    if (expanded) return filteredProjects;
    return filteredProjects.slice(0, 6);
  }, [filteredProjects, expanded]);

  const getTypeColorClass = (category: string) => {
    if (category.includes('java')) return 'text-sky-400';
    if (category.includes('ai')) return 'text-accent-teal';
    if (category.includes('ui')) return 'text-accent-purple';
    return 'text-accent-gold';
  };

  return (
    <section id="projects" className="projects py-24 px-6 md:px-12 lg:px-20 border-b border-border-color">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          05 — Projects
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary">
          My <em className="text-accent-gold italic font-normal">Work</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        {/* Search Input */}
        <div className="project-search-wrap relative mb-8">
          <Search className="project-search-icon absolute left-5 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5 pointer-events-none" />
          <input
            type="text"
            className="project-search w-full bg-primary border border-border-color text-text-primary pl-14 pr-5 py-4.5 font-mono text-sm tracking-wide rounded-xl outline-none focus:border-accent-gold transition-colors duration-300"
            placeholder="Search projects by name or technology… e.g. Java, FastAPI, AI, IoT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter buttons */}
        <div className="project-filters flex flex-wrap gap-2.5 mb-12">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => {
                setActiveFilter(f.key);
                setExpanded(false);
              }}
              className={`font-mono text-xs uppercase tracking-wider px-6 py-3 border rounded-xl cursor-pointer transition-all duration-300 ${
                activeFilter === f.key
                  ? 'border-accent-gold text-[#090d16] bg-accent-gold font-semibold shadow-sm'
                  : 'border-border-color text-text-secondary hover:border-accent-gold hover:text-accent-gold'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((p) => {
            const tcColorClass = getTypeColorClass(p.category);
            return (
              <div
                key={p.id}
                className="project-card border border-border-color overflow-hidden rounded-xl bg-primary relative flex flex-col hover:border-border-color-hover hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 text-left"
              >
                {/* Image Mock Container */}
                <div className="project-image h-52 overflow-hidden relative flex items-center justify-center bg-black/10">
                  <div className={`project-mock w-full h-full p-8 flex flex-col items-center justify-center gap-4 transition-transform duration-500 hover:scale-105 ${p.bgClass}`}>
                    <div className="project-icon-wrapper w-[80px] h-[80px] flex items-center justify-center bg-white/5 border border-white/10 rounded-xl hover:scale-110 transition-transform duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/5 text-accent-gold">
                      <ProjectIcon iconName={p.iconName} className="w-12 h-12" />
                    </div>
                    {p.live && (
                      <span className="mock-badge font-mono text-[10px] tracking-wider uppercase font-semibold text-accent-teal bg-accent-teal/10 border border-accent-teal/20 px-3 py-1 rounded-full absolute top-4 right-4">
                        ● LIVE
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Info */}
                <div className="project-info p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 mb-6">
                    <div className={`font-mono text-xs uppercase tracking-wider ${tcColorClass}`}>
                      {p.type}
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-text-primary">
                      {p.title}
                    </h3>
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                      {p.desc.length > 120 ? `${p.desc.substring(0, 120)}…` : p.desc}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="font-mono text-xs border border-border-color px-3 py-1 rounded-lg text-text-muted">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2.5 pt-5 border-t border-border-color">
                      <button
                        onClick={() => onOpenProjectDetails(p)}
                        className="project-link inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider border border-accent-gold/30 hover:border-accent-gold bg-transparent text-accent-gold hover:bg-accent-gold hover:text-black py-2.5 px-4.5 transition-all duration-300 rounded-xl cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" /> Details
                      </button>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider border border-border-color hover:border-accent-gold bg-transparent text-text-secondary hover:text-accent-gold py-2.5 px-4.5 transition-all duration-300 rounded-xl"
                      >
                        <Github className="w-3.5 h-3.5" /> GitHub
                      </a>
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider border border-border-color hover:border-accent-gold bg-transparent text-text-secondary hover:text-accent-gold py-2.5 px-4.5 transition-all duration-300 rounded-xl"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search Result feedback */}
        {filteredProjects.length === 0 && (
          <div className="no-results font-mono text-sm text-text-muted text-center py-16 flex items-center justify-center gap-2">
            <Search className="w-4 h-4" /> No projects found matching your search.
          </div>
        )}

        {/* View All Toggle Button */}
        {filteredProjects.length > 6 && (
          <div className="view-all-wrap flex justify-center mt-10">
            <button
              onClick={() => setExpanded(!expanded)}
              className="btn-secondary min-w-[220px] justify-center border border-border-color hover:border-accent-gold hover:text-accent-gold py-3 px-6 font-mono text-xs uppercase tracking-wider cursor-pointer rounded flex items-center gap-2 transition-all duration-300"
            >
              {expanded ? 'Show Less Projects' : 'View All Projects'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
