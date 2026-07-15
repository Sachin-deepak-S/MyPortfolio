import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Education() {
  const coursework = [
    'Digital Electronics',
    'Microprocessors',
    'VLSI Design',
    'Embedded Systems',
    'Signal Processing',
    'IoT & Wireless',
    'Data Structures',
    'OOP',
    'Communication',
    'Control Systems',
  ];

  const timeline = [
    {
      type: 'Class XII — Higher Secondary',
      school: 'Akshaya Academy Campus',
      location: 'TAAC, Oddanchatram · CBSE Board',
      duration: '2021–2023',
      score: '79%',
      board: 'CBSE',
    },
    {
      type: 'Class X — Secondary School',
      school: 'Akshaya Academy Campus',
      location: 'TAAC, Oddanchatram · CBSE Board',
      duration: '2020–2021',
      score: '81%',
      board: 'CBSE',
    },
  ];

  const stats = [
    {
      number: '7.67',
      label: 'CGPA',
      sublabel: '(Upto 6th Sem)',
    },
    {
      number: '7th',
      label: 'Current Semester',
      sublabel: 'Academic Year 26-27',
    },
    {
      number: '2027',
      label: 'Expected Graduation',
      sublabel: 'B.E. ECE Degree',
    },
  ];

  return (
    <section id="education" className="education min-h-screen py-24 px-6 md:px-12 lg:px-20 border-b border-border-color bg-transparent flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3"
        >
          <div className="w-8 h-[1px] bg-accent-gold" />
          02 — Education
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary"
        >
          My <em className="text-accent-gold italic font-normal">Background</em>
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 0.5, scaleX: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-12 h-[1px] bg-accent-gold mb-12 origin-left" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - College Degree Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 text-left space-y-6 lg:sticky lg:top-24 h-fit"
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-gold">
              B.E. Electronics &amp; Communication Engineering
            </div>
            <h3 className="font-serif text-3xl md:text-4xl font-medium leading-tight text-text-primary">
              M. Kumarasamy College of Engineering
            </h3>
            <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
              <MapPin className="w-3.5 h-3.5" />
              Karur, Tamil Nadu
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent-teal border border-accent-teal/30 px-4 py-1.5 rounded-full bg-accent-teal/5 w-fit">
              <Calendar className="w-3.5 h-3.5" />
              2023 – 2027 (Expected)
            </div>

            <div className="edu-status border border-border-color p-6 rounded-xl bg-tertiary relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-1">
                Current Status
              </div>
              <div className="font-serif text-2xl md:text-3xl font-semibold text-text-primary">
                7th Semester
              </div>
              <div className="font-mono text-[10px] text-text-muted mt-1">
                Academic Year 2026–27
              </div>
            </div>
          </motion.div>
 
          {/* Right Column - Timeline, Key Stats, Coursework */}
          <div className="lg:col-span-7 space-y-12">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="edu-stat border border-border-color p-6 rounded-xl text-center bg-tertiary hover:border-accent-gold/40 hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-center min-h-[140px]"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="font-serif text-4xl md:text-5xl font-semibold text-accent-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="font-mono text-xs md:text-sm text-text-muted tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[10px] md:text-xs text-text-muted/60 mt-1 font-mono">
                    {stat.sublabel}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Key Coursework */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <div className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] text-left">
                Key Coursework
              </div>
              <div className="flex flex-wrap gap-2 justify-start">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="font-mono text-[11px] border border-border-color px-3.5 py-1.5 rounded-lg text-text-secondary hover:border-accent-gold hover:text-accent-gold hover:bg-accent-gold/5 transition-all duration-300 cursor-default"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Schooling Timeline */}
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-4 text-left"
              >
                Schooling Timeline
              </motion.div>
              <div className="relative border-l border-border-color pl-6 ml-2 space-y-8">
                {timeline.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    className="relative group text-left"
                  >
                    {/* Circle Bullet */}
                    <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-primary border-2 border-accent-gold group-hover:bg-accent-gold transition-colors duration-300" />

                    <div className="timeline-content border border-border-color p-6 rounded-xl bg-tertiary group-hover:border-accent-gold/40 hover:translate-x-1.5 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      <div className="font-mono text-[10px] text-accent-gold uppercase tracking-[0.15em] mb-1">
                        {item.type}
                      </div>
                      <h4 className="font-serif text-lg md:text-xl font-semibold text-text-primary">
                        {item.school}
                      </h4>
                      <div className="font-mono text-[11px] text-text-muted mb-3">
                        {item.location}
                      </div>
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted border border-border-color px-2.5 py-0.5 rounded-lg">
                          <Calendar className="w-3 h-3" />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent-gold border border-accent-gold/20 px-2.5 py-0.5 bg-accent-gold/5 rounded-lg font-semibold">
                          <Award className="w-3 h-3" />
                          {item.score}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted border border-border-color px-2.5 py-0.5 rounded-lg">
                          {item.board}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
