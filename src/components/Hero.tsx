import React, { useState, useEffect } from 'react';
import { Download, ArrowRight, User } from 'lucide-react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const phrases = ['ECE Student', 'Full-Stack Developer', 'AI & IoT Projects', 'UI/UX Designer', 'Problem Solver'];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let typingTimer: NodeJS.Timeout;

    const handleTyping = () => {
      const currentPhrase = phrases[phraseIndex];
      if (!deleting) {
        setTypedText(currentPhrase.substring(0, charIndex + 1));
        charIndex++;

        if (charIndex === currentPhrase.length) {
          deleting = true;
          typingTimer = setTimeout(handleTyping, 1200); // Wait on complete phrase
        } else {
          typingTimer = setTimeout(handleTyping, 95);
        }
      } else {
        setTypedText(currentPhrase.substring(0, charIndex - 1));
        charIndex--;

        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typingTimer = setTimeout(handleTyping, 320); // Wait before typing next phrase
        } else {
          typingTimer = setTimeout(handleTyping, 48);
        }
      }
    };

    typingTimer = setTimeout(handleTyping, 1200);

    return () => clearTimeout(typingTimer);
  }, []);

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetEl = document.getElementById('projects');
    if (targetEl) {
      const navOffset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero min-h-screen py-24 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center px-6 md:px-12 lg:px-20 relative overflow-hidden bg-transparent border-none">
      <div className="hero-bg-grid absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-30" />
      <div className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(200,169,110,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Hero Left Content */}
      <div className="hero-left relative z-10 text-left lg:col-span-7">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#121a2e] border border-accent-teal/20 rounded-full font-mono text-[10px] tracking-wider uppercase text-accent-teal mb-8 hover:border-accent-teal/40 transition-colors duration-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
          </span>
          Available for opportunities
        </div>
        
        <h1 className="hero-name font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight leading-[1.02] tracking-tight mb-4 text-text-primary">
          Sachin
          <span className="font-semibold block text-accent-gold mt-1 lg:mt-2 bg-gradient-to-r from-accent-gold via-[#e6c58a] to-accent-gold bg-clip-text text-transparent">Deepak S</span>
        </h1>

        <div className="hero-typed font-serif text-xl sm:text-2xl lg:text-3xl font-light italic text-text-secondary mb-8 h-12 flex items-center">
          <span className="text-accent-teal/90 font-mono text-sm not-italic mr-3 font-semibold tracking-wider">⚡</span>
          <span>{typedText}</span>
          <span className="typed-cursor text-accent-gold animate-pulse ml-0.5">|</span>
        </div>

        <p className="hero-desc max-w-[540px] text-[15px] sm:text-base leading-relaxed text-text-secondary mb-10">
          ECE student &amp; creative builder at the intersection of <span className="text-text-primary font-medium">hardware, code &amp; design</span>. I craft things that are as functional as they are beautiful.
        </p>

        <div className="hero-cta flex flex-wrap gap-4 items-center">
          <a
            href="https://drive.google.com/file/d/1iO5Gi3njCmoioCg7tumxacSGvnP-bzrk/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-accent-gold hover:opacity-95 text-[#090d16] py-4 px-8 font-mono text-[11px] tracking-widest uppercase cursor-pointer rounded flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(200,169,110,0.4)] font-semibold overflow-hidden"
          >
            <Download className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" /> Download Resume
          </a>
          <a
            href="#projects"
            onClick={handleScrollToWork}
            className="group border border-border-color bg-secondary/30 hover:bg-secondary/60 hover:border-accent-gold hover:text-accent-gold py-4 px-8 font-mono text-[11px] tracking-widest uppercase text-text-primary rounded flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5"
          >
            View Work <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Hero Right Media */}
      <div className="hero-right relative z-10 flex justify-center items-center mt-12 lg:mt-0 lg:col-span-5">
        <div className="profile-frame group relative w-[260px] h-[320px] sm:w-[300px] sm:h-[370px] md:w-[340px] md:h-[420px] lg:w-[340px] lg:h-[430px] xl:w-[380px] xl:h-[480px]">
          {/* Decorative subtle abstract elements behind */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-gold/10 to-accent-teal/5 blur-3xl rounded -z-10 group-hover:opacity-100 transition-opacity duration-700" />
          
          {/* Sleek dynamic outline frames */}
          <div className="absolute -inset-3 border border-accent-gold/10 rounded pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          <div className="absolute -inset-6 border border-border-color/20 rounded pointer-events-none -translate-x-1 -translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 ease-out" />
          
          {/* Main Photo Frame */}
          <div className="profile-image w-full h-full overflow-hidden relative border border-border-color rounded bg-secondary/20 shadow-2xl transition-all duration-500 group-hover:border-accent-gold/40">
            {!imageError ? (
              <img
                src="https://github.com/Sachin-deepak-S.png"
                alt="Sachin Deepak S"
                className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="profile-placeholder w-full h-full flex flex-col items-center justify-center gap-4 border border-border-color bg-gradient-to-br from-[#121824] to-[#090d16]">
                <div className="w-16 h-16 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                  <User className="w-8 h-8" />
                </div>
                <p className="font-mono text-xs text-text-muted text-center">Profile Photo</p>
              </div>
            )}
            
            {/* Elegant vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d16]/30 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Badges with Premium Styling */}
          {/* Bottom-Left Badge: GitHub Repos */}
          <div className="profile-badge absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-secondary/90 backdrop-blur-md border border-border-color py-3 px-5 sm:py-4 sm:px-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] rounded group-hover:-translate-y-1 transition-transform duration-300">
            <div className="badge-number font-serif text-2xl sm:text-4xl font-semibold text-accent-gold leading-none mb-1">
              11+
            </div>
            <div className="badge-label font-mono text-[8px] sm:text-[9px] text-text-muted tracking-wider uppercase">
              GitHub Repos
            </div>
          </div>

          {/* Top-Right Badge: CGPA */}
          <div className="profile-badge absolute -top-4 -right-4 sm:-top-5 sm:-right-5 bg-secondary/90 backdrop-blur-md border border-border-color py-3 px-5 sm:py-4 sm:px-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] rounded group-hover:translate-y-1 transition-transform duration-300">
            <div className="badge-number font-serif text-2xl sm:text-4xl font-semibold text-accent-teal leading-none mb-1">
              7.67
            </div>
            <div className="badge-label font-mono text-[8px] sm:text-[9px] text-text-muted tracking-wider uppercase">
              7th Sem CGPA
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none hidden md:flex">
        <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-text-muted">Scroll</span>
        <div className="scroll-line w-[1px] h-10 bg-gradient-to-b from-accent-gold to-transparent" />
      </div>
    </section>
  );
}
