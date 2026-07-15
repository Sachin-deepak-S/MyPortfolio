import { Calendar, Award, ExternalLink, Cpu, Shield, Code } from 'lucide-react';
import { experienceData } from '../data';

export default function Experience() {
  const getBadgeIcon = (type: 'solar' | 'aicte' | 'completed') => {
    switch (type) {
      case 'solar':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'aicte':
        return <Shield className="w-3.5 h-3.5" />;
      case 'completed':
        return <Code className="w-3.5 h-3.5" />;
    }
  };

  const getBadgeClass = (type: 'solar' | 'aicte' | 'completed') => {
    switch (type) {
      case 'solar':
        return 'text-accent-gold border-accent-gold/30 bg-accent-gold/10';
      case 'aicte':
        return 'text-accent-purple border-accent-purple/30 bg-accent-purple/10';
      case 'completed':
        return 'text-accent-teal border-accent-teal/30 bg-accent-teal/10';
    }
  };

  return (
    <section id="experience" className="experience py-24 px-6 md:px-12 lg:px-20 border-b border-border-color">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          03 — Experience
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary">
          Internship <em className="text-accent-gold italic font-normal">Journey</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="space-y-8">
          {experienceData.map((exp, idx) => (
            <div
              key={exp.id}
              className={`exp-card border border-border-color p-8 md:p-10 rounded-xl bg-tertiary relative overflow-hidden group hover:border-border-color-hover hover:translate-x-1.5 transition-all duration-300 text-left`}
            >
              {/* Highlight bar inside card depending on card index */}
              <div
                className={`absolute top-0 left-0 w-[4px] h-0 group-hover:h-full transition-all duration-500 ${
                  idx === 0
                    ? 'bg-gradient-to-b from-accent-gold to-transparent'
                    : idx === 1
                    ? 'bg-gradient-to-b from-accent-purple to-transparent'
                    : 'bg-gradient-to-b from-accent-teal to-transparent'
                }`}
              />

              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-text-primary">
                    {exp.role}
                  </h3>
                  <div className={`font-mono text-sm tracking-wider uppercase font-bold ${
                    idx === 0 ? 'text-accent-gold' : idx === 1 ? 'text-accent-purple' : 'text-accent-teal'
                  }`}>
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-2.5 text-left md:text-right">
                  <div className="flex items-center gap-1.5 font-mono text-xs md:text-sm text-text-muted">
                    <Calendar className="w-4 h-4" />
                    {exp.duration}
                  </div>
                  <div className={`inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase border px-3.5 py-1.5 rounded-lg ${getBadgeClass(exp.badgeType)}`}>
                    {getBadgeIcon(exp.badgeType)}
                    {exp.badgeText}
                  </div>
                </div>
              </div>

              <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-6">
                {exp.desc}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs border border-border-color px-3.5 py-1.5 rounded-lg text-text-muted hover:border-accent-gold hover:text-accent-gold transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={exp.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider border px-6 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 ${
                  idx === 0
                    ? 'text-accent-gold border-accent-gold/45 hover:bg-accent-gold/10 hover:border-accent-gold'
                    : idx === 1
                    ? 'text-accent-purple border-accent-purple/45 hover:bg-accent-purple/10 hover:border-accent-purple'
                    : 'text-accent-teal border-accent-teal/45 hover:bg-accent-teal/10 hover:border-accent-teal'
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
