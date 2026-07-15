import { Briefcase, Trophy, Github, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const stats = [
    {
      number: '3',
      label: 'Internships',
      icon: <Briefcase className="w-5 h-5 text-accent-gold" />,
      colorClass: 'text-accent-gold',
      hoverBorder: 'hover:border-accent-gold/40'
    },
    {
      number: '3',
      label: 'Achievements',
      icon: <Trophy className="w-5 h-5 text-accent-purple" />,
      colorClass: 'text-accent-purple',
      hoverBorder: 'hover:border-accent-purple/40'
    },
    {
      number: '11+',
      label: 'GitHub Repos',
      icon: <Github className="w-5 h-5 text-accent-teal" />,
      colorClass: 'text-accent-teal',
      hoverBorder: 'hover:border-accent-teal/40'
    },
    {
      number: '7.67',
      label: 'CGPA',
      icon: <GraduationCap className="w-5 h-5 text-accent-gold" />,
      colorClass: 'text-accent-gold',
      hoverBorder: 'hover:border-accent-gold/40'
    },
  ];

  return (
    <section id="about" className="about min-h-screen py-24 px-6 md:px-12 lg:px-20 border-b border-border-color flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3"
        >
          <div className="w-8 h-[1px] bg-accent-gold" />
          01 — About
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary"
        >
          Who I <em className="text-accent-gold italic font-normal">Am</em>
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 0.5, scaleX: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-12 h-[1px] bg-accent-gold mb-12 origin-left" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* About Text */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              Hey! I'm <strong className="text-text-primary font-medium">Sachin Deepak S</strong>, an ECE student who bridges the gap between <em className="text-accent-gold italic">hardware and software</em>. From designing PCBs to building full-stack web apps, I love creating things end-to-end.
            </p>
            <blockquote className="border-l-2 border-accent-gold pl-6 py-1 font-serif text-lg md:text-xl italic text-text-primary">
              "I don't just write code — I craft experiences."
            </blockquote>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              I've won prizes at <strong className="text-text-primary font-medium">M. Kumarasamy College of Engineering</strong> (ENTREPIX Ideathon 2025) and <strong className="text-text-primary font-medium">K.S. Rangasamy College of Technology</strong> (PCBathon, DAKSHAA T26 2026), participated in a conference at <strong className="text-text-primary font-medium">Surya College of Engineering &amp; Technology, Erode</strong>, and completed <em className="text-accent-gold italic">3 internships</em> at Vikram Solar, Edunet (AICTE) and InternPe.
            </p>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              Whether writing <strong className="text-text-primary font-medium">clean Java code</strong>, crafting <strong className="text-text-primary font-medium">pixel-perfect UI</strong>, or building IoT systems with custom PCBs — I bring obsessive attention to detail to everything I build.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`stat-card border border-border-color bg-tertiary shadow-sm p-6 rounded-xl text-center hover:shadow-xl transition-all duration-300 relative overflow-hidden group ${stat.hoverBorder} flex flex-col items-center justify-center min-h-[165px]`}
              >
                {/* Visual hover background subtle gold glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Horizontal line hover indicator */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left pointer-events-none" />
                
                {/* Decorative floating icon wrapper */}
                <div className="mb-3.5 p-2.5 rounded-full bg-secondary/80 border border-border-color group-hover:border-accent-gold/20 group-hover:bg-primary transition-colors duration-300">
                  {stat.icon}
                </div>

                <div className={`font-serif text-4xl md:text-5xl font-semibold leading-none mb-2 ${stat.colorClass}`}>
                  {stat.number}
                </div>
                <div className="font-mono text-xs md:text-sm text-text-muted tracking-wider uppercase mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
