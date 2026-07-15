import { useState, useEffect, useRef } from 'react';
import {
  Linkedin,
  Github,
  Twitter,
  Mail,
  ArrowUp,
  MessageCircle,
  FileCode
} from 'lucide-react';
import { Project } from './types';

// Component imports
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Recognition from './components/Recognition';
import WritingOpenSource from './components/WritingOpenSource';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [darkTheme, setDarkTheme] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const localTheme = localStorage.getItem('theme');
      return localTheme ? localTheme === 'dark' : false; // Default is Light Mode (false)
    }
    return false;
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Scroll details
  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showFloatingShare, setShowFloatingShare] = useState(false);

  // Init Theme
  useEffect(() => {
    const localTheme = localStorage.getItem('theme');
    const isDark = localTheme ? localTheme === 'dark' : false; // Default is Light Mode (false)
    setDarkTheme(isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, []);

  const handleThemeToggle = () => {
    const nextDark = !darkTheme;
    setDarkTheme(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', nextDark ? 'dark' : 'light');
  };

  // Scroll listeners
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? y / docHeight : 0;

      setReadingProgress(ratio * 100);
      setShowBackToTop(y > 400);
      setShowFloatingShare(y > 260);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const circumference = 126; // 2 * pi * r = 2 * 3.14 * 20
  const dashoffset = circumference - (readingProgress / 100) * circumference;

  return (
    <div className="relative min-h-screen text-text-primary selection:bg-accent-gold selection:text-black">
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-accent-gold to-accent-teal z-[1200] transition-[width] duration-75"
        style={{ width: `${readingProgress}%` }}
        aria-hidden="true"
      />

      {/* Floating share side links */}
      <div
        className={`floating-share fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-[1100] p-2 border border-border-color bg-secondary/80 backdrop-blur-md rounded shadow-2xl transition-all duration-300 ${
          showFloatingShare ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
        aria-label="Social links menu"
      >
        <a
          href="https://www.linkedin.com/in/sachin-deepak-s/"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-share-btn w-9 h-9 border border-border-color bg-transparent text-text-secondary hover:text-accent-gold hover:border-accent-gold hover:-translate-x-0.5 hover:scale-105 flex items-center justify-center transition-all rounded cursor-pointer"
          aria-label="LinkedIn profile"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="https://github.com/Sachin-deepak-S"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-share-btn w-9 h-9 border border-border-color bg-transparent text-text-secondary hover:text-accent-gold hover:border-accent-gold hover:-translate-x-0.5 hover:scale-105 flex items-center justify-center transition-all rounded cursor-pointer"
          aria-label="GitHub profile"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href="https://x.com/s_sachin35745"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-share-btn w-9 h-9 border border-border-color bg-transparent text-text-secondary hover:text-accent-gold hover:border-accent-gold hover:-translate-x-0.5 hover:scale-105 flex items-center justify-center transition-all rounded cursor-pointer"
          aria-label="X profile"
        >
          <Twitter className="w-4 h-4" />
        </a>
        <a
          href="https://wa.me/917904455034"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-share-btn w-9 h-9 border border-border-color bg-transparent text-text-secondary hover:text-accent-gold hover:border-accent-gold hover:-translate-x-0.5 hover:scale-105 flex items-center justify-center transition-all rounded cursor-pointer"
          aria-label="WhatsApp chat"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
        <a
          href="mailto:sachindeepak4181@gmail.com"
          className="floating-share-btn w-9 h-9 border border-border-color bg-transparent text-text-secondary hover:text-accent-gold hover:border-accent-gold hover:-translate-x-0.5 hover:scale-105 flex items-center justify-center transition-all rounded cursor-pointer"
          aria-label="Send Email"
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>

      {/* 3D Torus Backdrop canvas */}
      <BackgroundCanvas />

      {/* App Layout elements */}
      <Navbar darkTheme={darkTheme} onThemeToggle={handleThemeToggle} />

      <main className="relative z-10 w-full">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects onOpenProjectDetails={(p) => setSelectedProject(p)} />
        <Recognition />
        <WritingOpenSource />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer py-8 px-6 md:px-12 lg:px-20 border-t border-border-color flex flex-col md:flex-row justify-between items-center gap-4 text-center text-text-secondary">
        <div className="footer-text font-mono text-[10px] md:text-xs">
          © 2026 <span className="text-accent-gold font-medium">Sachin Deepak S</span> — All rights reserved
        </div>
        <div className="footer-text font-mono text-[10px] md:text-xs flex items-center gap-1.5 justify-center">
          Built with <span className="text-red-500 text-sm">❤️</span> &amp; lots of coffee —{' '}
          <a
            href="https://github.com/Sachin-deepak-S/MyPortfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-gold hover:text-accent-gold-light hover:underline flex items-center gap-1"
          >
            <FileCode className="w-3.5 h-3.5" /> View Source
          </a>
        </div>
      </footer>

      {/* Scroll Back to Top Circular button */}
      <button
        onClick={handleBackToTop}
        className={`back-to-top fixed bottom-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-secondary shadow-2xl border-none cursor-pointer z-[99] transition-all duration-300 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 45 45">
          <circle
            className="stroke-border-color fill-none"
            cx="22.5"
            cy="22.5"
            r="20"
            strokeWidth="2"
          />
          <circle
            className="stroke-accent-gold fill-none transition-[stroke-dashoffset] duration-75"
            cx="22.5"
            cy="22.5"
            r="20"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
          />
        </svg>
        <span className="w-9 h-9 rounded-full bg-secondary border border-border-color hover:border-accent-gold text-text-secondary hover:text-accent-gold flex items-center justify-center transition-colors">
          <ArrowUp className="w-4 h-4" />
        </span>
      </button>

      {/* Project details overlay Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
