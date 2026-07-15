import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Mail } from 'lucide-react';

interface NavbarProps {
  darkTheme: boolean;
  onThemeToggle: () => void;
}

export default function Navbar({ darkTheme, onThemeToggle }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Awards', href: '#awards' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      // Simple nav spy
      const sections = ['hero', 'about', 'education', 'experience', 'skills', 'projects', 'awards', 'blog', 'contact'];
      const scrollPos = window.scrollY + 100;

      let current = 'hero';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop) {
          current = section;
        }
      }

      // Check if near bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const navOffset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      if (window.history.pushState) {
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-[1000] flex justify-between items-center transition-all duration-300 ${
          scrolled
            ? 'py-4 px-6 md:px-12 bg-nav-bg border-b border-border-color backdrop-blur-md'
            : 'py-6 px-6 md:px-12 bg-transparent'
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="font-sans text-2xl md:text-[26px] font-bold tracking-tight text-text-primary decoration-transparent hover:opacity-85 transition-opacity"
        >
          Sachin<span className="text-text-muted">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden xl:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-mono text-[11px] uppercase tracking-[0.15em] transition-colors relative pb-1 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-accent-gold after:w-full'
                    : 'text-text-secondary hover:text-accent-gold after:w-0'
                } after:content-[""] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-accent-gold after:transition-[width] after:duration-300`}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:sachindeepak4181@gmail.com"
              className="border border-accent-gold px-5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-text-primary hover:bg-accent-gold hover:text-black transition-all duration-300 rounded"
            >
              Hire Me
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="w-10 h-10 border border-border-color bg-transparent text-text-secondary hover:border-accent-gold hover:text-accent-gold hover:rotate-180 flex items-center justify-center transition-all duration-300 rounded cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-10 h-10 border border-border-color hover:border-accent-gold hover:text-accent-gold flex items-center justify-center text-text-primary transition-all rounded cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed inset-y-0 right-0 z-[999] w-full max-w-[320px] bg-secondary/95 border-l border-border-color backdrop-blur-lg flex flex-col justify-center items-center gap-6 transition-transform duration-300 ease-custom xl:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Fullscreen Overlay for mobile drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-[-1] right-[320px] w-screen"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
        <div className="flex flex-col items-center gap-6 w-full px-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`font-serif text-3xl transition-colors ${
                activeSection === link.href.replace('#', '') ? 'text-accent-gold' : 'text-text-primary hover:text-accent-gold'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="mailto:sachindeepak4181@gmail.com"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center border border-accent-gold font-mono text-[13px] uppercase tracking-[0.15em] text-text-primary hover:bg-accent-gold hover:text-black py-3 px-6 mt-4 transition-all duration-300 rounded"
          >
            Hire Me
          </a>
        </div>
      </div>
    </>
  );
}
