import { useEffect, useState, useRef } from 'react';
import { skillsData } from '../data';

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="skills py-24 px-6 md:px-12 lg:px-20 border-b border-border-color">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          04 — Skills
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary">
          What I <em className="text-accent-gold italic font-normal">Do</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => {
            const colors = ['text-accent-gold', 'text-accent-purple', 'text-accent-teal'];
            const colorClass = colors[idx % colors.length];

            const gradients = [
              'bg-gradient-to-r from-accent-gold to-accent-teal',
              'bg-gradient-to-r from-accent-purple to-accent-gold',
              'bg-gradient-to-r from-accent-teal to-accent-purple'
            ];
            const gradientClass = gradients[idx % gradients.length];

            return (
              <div
                key={idx}
                className="skill-category border border-border-color p-8 md:p-10 rounded-xl bg-tertiary hover:border-border-color-hover hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <span className="text-4xl mb-4 block">{category.icon}</span>
                  <h3 className={`font-mono text-sm font-bold tracking-widest uppercase mb-1.5 ${colorClass}`}>
                    {category.title}
                  </h3>
                  <p className="font-mono text-xs text-text-muted mb-6 pb-4 border-b border-border-color leading-relaxed">
                    {category.desc}
                  </p>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center font-mono text-xs tracking-wide text-text-secondary">
                          <span>{skill.name}</span>
                          <span className="font-semibold">{skill.progress}%</span>
                        </div>
                        <div className="h-2.5 bg-primary border border-border-color overflow-hidden rounded-full">
                          <div
                            className={`h-full rounded-full transition-all duration-[1.2s] ease-custom ${gradientClass}`}
                            style={{ width: isVisible ? `${skill.progress}%` : '0%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
