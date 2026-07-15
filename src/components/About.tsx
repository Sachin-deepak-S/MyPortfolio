export default function About() {
  const stats = [
    { number: '3', label: 'Internships' },
    { number: '3', label: 'Achievements' },
    { number: '11+', label: 'GitHub Repos' },
    { number: '7.67', label: 'CGPA' },
  ];

  return (
    <section id="about" className="about min-h-screen py-24 px-6 md:px-12 lg:px-20 border-b border-border-color flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          01 — About
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary">
          Who I <em className="text-accent-gold italic font-normal">Am</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* About Text */}
          <div className="lg:col-span-7 text-left space-y-6">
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
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="stat-card border border-border-color bg-tertiary shadow-sm p-8 rounded text-center hover:border-accent-gold hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="font-serif text-4.5xl font-semibold text-accent-gold leading-none mb-2">
                  {stat.number}
                </div>
                <div className="font-mono text-[9px] md:text-[10px] text-text-muted tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
