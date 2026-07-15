import { useState, useEffect } from 'react';
import { Award, Shield, Compass, Calendar, Trophy, ExternalLink, GraduationCap, Globe } from 'lucide-react';
import { achievementsData, certificationsData } from '../data';

export default function Recognition() {
  const [activeTab, setActiveTab] = useState<'achievements' | 'certifications'>('achievements');
  const [animateRings, setAnimateRings] = useState(false);

  useEffect(() => {
    if (activeTab === 'certifications') {
      const timer = setTimeout(() => setAnimateRings(true), 150);
      return () => clearTimeout(timer);
    } else {
      setAnimateRings(false);
    }
  }, [activeTab]);

  const statsChips = [
    { label: 'Awards & Prizes', value: '3', color: '#c8a96e', icon: <Trophy className="w-3.5 h-3.5" /> },
    { label: 'Certifications', value: '5', color: '#4a9e8e', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { label: 'National Events', value: '2', color: '#8b6bb1', icon: <Globe className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="awards" className="certificates py-24 px-6 md:px-12 lg:px-20 border-b border-border-color">
      <div className="max-w-7xl mx-auto text-center">
        {/* Label and Title */}
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center justify-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          06 — Recognition
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary text-center">
          Achievements &amp; <em className="text-accent-gold italic font-normal">Certifications</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mx-auto mb-12" />

        {/* Cert Stats Row */}
        <div className="cert-stats-row flex flex-wrap gap-4 justify-center mb-12">
          {statsChips.map((chip, idx) => (
            <div
              key={idx}
              className="cert-stat-chip flex items-center gap-3 px-6 py-3 border border-border-color bg-primary text-text-secondary rounded font-mono text-xs uppercase tracking-wider"
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: chip.color }}
              />
              <span className="font-bold text-sm text-text-primary">{chip.value}</span>
              <span className="flex items-center gap-1 text-text-muted">
                {chip.icon}
                {chip.label}
              </span>
            </div>
          ))}
        </div>

        {/* Sliding Tab Switcher */}
        <div className="cert-toggle-wrap flex justify-center mb-12">
          <div className="cert-toggle relative inline-flex bg-primary border border-border-color p-1 rounded-lg">
            {/* Sliding Pill Indicator */}
            <div
              className="absolute top-1 bottom-1 bg-accent-gold rounded-md transition-all duration-300 ease-custom z-0"
              style={{
                width: 'calc(50% - 4px)',
                left: activeTab === 'achievements' ? '4px' : 'calc(50%)',
              }}
            />
            <button
              onClick={() => setActiveTab('achievements')}
              className={`relative z-10 font-mono text-[10px] md:text-xs uppercase tracking-wider px-6 py-2.5 border-none bg-transparent flex items-center gap-2 cursor-pointer transition-colors duration-300 ${
                activeTab === 'achievements' ? 'text-black font-semibold' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <Award className="w-4 h-4" /> Achievements
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`relative z-10 font-mono text-[10px] md:text-xs uppercase tracking-wider px-6 py-2.5 border-none bg-transparent flex items-center gap-2 cursor-pointer transition-colors duration-300 ${
                activeTab === 'certifications' ? 'text-black font-semibold' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Certifications
            </button>
          </div>
        </div>

        {/* Tab Panels */}
        <div className="text-left">
          {activeTab === 'achievements' && (
            <div className="certs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fadeInUp_0.4s_ease]">
              {achievementsData.map((ach) => (
                <div
                  key={ach.id}
                  className="cert-card relative overflow-hidden bg-primary border border-border-color hover:border-border-color-hover hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 rounded flex flex-col justify-between"
                >
                  {/* Card top gradient header */}
                  <div className="cert-card-top h-28 relative overflow-hidden flex items-end justify-between p-6 bg-gradient-to-br from-[#1a1208] to-[#2d1f0a]">
                    <span className="cert-prize-pill font-mono text-[9px] tracking-widest uppercase font-semibold text-accent-gold border border-accent-gold/50 px-3 py-1 bg-accent-gold/10 rounded-full z-10 flex items-center gap-1">
                      <Trophy className="w-3 h-3 fill-accent-gold" /> {ach.prize}
                    </span>
                    <div className="cert-card-emoji text-5xl absolute top-1/2 right-6 -translate-y-1/2 opacity-80 group-hover:scale-110 transition-transform duration-300">
                      {ach.emoji}
                    </div>
                  </div>

                  <div className="cert-card-body p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3 mb-6">
                      <div className="cert-card-date font-mono text-[10px] text-text-muted flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {ach.date}
                      </div>
                      <h3 className="font-serif text-lg md:text-xl font-semibold text-text-primary">
                        {ach.title}
                      </h3>
                      <div className="font-mono text-[10px] text-accent-gold tracking-wider uppercase font-medium">
                        {ach.organization}
                      </div>
                      <p className="text-text-secondary text-xs md:text-sm leading-relaxed border-t border-border-color pt-4 mt-2">
                        {ach.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={ach.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-view-btn inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider border border-accent-gold/30 hover:border-accent-gold bg-transparent text-accent-gold hover:bg-accent-gold/5 py-2 px-4 transition-all duration-300 rounded"
                      >
                        <ExternalLink className="w-3 h-3" /> View Certificate
                      </a>
                      {ach.publicationUrl && (
                        <a
                          href={ach.publicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-view-btn inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider border border-accent-teal/35 hover:border-accent-teal bg-transparent text-accent-teal hover:bg-accent-teal/5 py-2 px-4 transition-all duration-300 rounded"
                        >
                          <Globe className="w-3 h-3" /> View Publication
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="certs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fadeInUp_0.4s_ease]">
              {certificationsData.map((cert) => {
                const hasScore = typeof cert.score === 'number';
                const circumference = 188.5; // 2 * pi * r = 2 * 3.14 * 30
                const scorePercentage = hasScore ? (cert.maxScore ? (cert.score! / cert.maxScore) * 100 : cert.score!) : 100;
                const dashoffset = circumference - (scorePercentage / 100) * circumference;

                return (
                  <div
                    key={cert.id}
                    className="cert-card relative overflow-hidden bg-primary border border-border-color hover:border-border-color-hover hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 rounded flex flex-col justify-between"
                  >
                    {/* Card top score header */}
                    <div className="cert-card-top h-28 relative overflow-hidden flex items-end justify-between p-6 bg-gradient-to-br from-[#0e1a1e] to-[#122228]">
                      <span className="cert-platform-tag font-mono text-[9px] tracking-widest uppercase font-semibold text-text-secondary border border-white/10 px-3 py-1 bg-white/5 rounded z-10">
                        {cert.platform}
                      </span>

                      {/* Scoring Ring */}
                      <div className="cert-score-ring relative w-16 h-16 flex items-center justify-center">
                        <svg className="-rotate-90 w-full h-full" viewBox="0 0 72 72">
                          <circle
                            className="stroke-white/5 fill-none"
                            cx="36"
                            cy="36"
                            r="30"
                            strokeWidth="4"
                          />
                          <circle
                            className="stroke-accent-teal fill-none transition-all duration-1000 ease-out"
                            cx="36"
                            cy="36"
                            r="30"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={animateRings ? dashoffset : circumference}
                            style={{ stroke: cert.color }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center font-mono leading-none">
                          {hasScore ? (
                            <>
                              <span className="text-white text-[11px] font-bold">
                                {cert.maxScore ? `${cert.score}/${cert.maxScore}` : `${cert.score}%`}
                              </span>
                              <span className="text-[6px] uppercase tracking-wider text-text-muted mt-0.5">
                                {cert.scoreLabel}
                              </span>
                            </>
                          ) : (
                            <>
                              <Shield className="w-5 h-5 text-accent-teal" style={{ color: cert.color }} />
                              <span className="text-[6px] uppercase tracking-wider text-text-muted mt-1">
                                {cert.scoreLabel}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="cert-card-body p-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-3 mb-6">
                        <div className="cert-card-date font-mono text-[10px] text-text-muted flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5" />
                          {cert.date}
                        </div>
                        <h3 className="font-serif text-lg md:text-xl font-semibold text-text-primary">
                          {cert.title}
                        </h3>
                        <div className="font-mono text-[10px] text-accent-gold tracking-wider uppercase font-medium">
                          {cert.organization}
                        </div>
                        <p className="text-text-secondary text-xs md:text-sm leading-relaxed border-t border-border-color pt-4 mt-2">
                          {cert.desc}
                        </p>
                      </div>

                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-view-btn inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider border border-accent-gold/30 hover:border-accent-gold bg-transparent text-accent-gold hover:bg-accent-gold/5 py-2 px-4 transition-all duration-300 rounded self-start"
                      >
                        <ExternalLink className="w-3 h-3" /> View Certificate
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
