import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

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

  return (
    <section id="education" className="education py-24 px-6 md:px-12 lg:px-20 border-b border-border-color bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          02 — Education
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary">
          My <em className="text-accent-gold italic font-normal">Background</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - College Degree Info */}
          <div className="lg:col-span-5 text-left space-y-6 lg:sticky lg:top-24 h-fit">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-gold">
              B.E. Electronics &amp; Communication Engineering
            </div>
            <h3 className="font-serif text-3xl font-medium leading-tight text-text-primary">
              M. Kumarasamy College of Engineering
            </h3>
            <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
              <MapPin className="w-3.5 h-3.5" />
              Karur, Tamil Nadu
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent-teal border border-accent-teal/30 px-4 py-1.5 rounded-full bg-accent-teal/5">
              <Calendar className="w-3.5 h-3.5" />
              2023 – 2027 (Expected)
            </div>

            <div className="edu-status border border-border-color p-6 rounded bg-tertiary">
              <div className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-1">
                Current Status
              </div>
              <div className="font-serif text-2xl font-semibold text-text-primary">
                7th Semester
              </div>
              <div className="font-mono text-[10px] text-text-muted mt-1">
                Academic Year 2026–27
              </div>
            </div>
          </div>
 
          {/* Right Column - Timeline, Key Stats, Coursework */}
          <div className="lg:col-span-7 space-y-12">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="edu-stat border border-border-color p-6 rounded text-center bg-tertiary hover:border-accent-gold transition-colors duration-300">
                <div className="font-serif text-3xl font-bold text-accent-gold">7.67</div>
                <div className="font-mono text-[9px] text-text-muted uppercase tracking-wider mt-1">
                  CGPA<br /><span className="text-[7px] text-text-muted/60">(Upto 6th Sem)</span>
                </div>
              </div>
              <div className="edu-stat border border-border-color p-6 rounded text-center bg-tertiary hover:border-accent-gold transition-colors duration-300">
                <div className="font-serif text-3xl font-bold text-accent-gold">7th</div>
                <div className="font-mono text-[9px] text-text-muted uppercase tracking-wider mt-1">
                  Current<br />Semester
                </div>
              </div>
              <div className="edu-stat border border-border-color p-6 rounded text-center bg-tertiary hover:border-accent-gold transition-colors duration-300">
                <div className="font-serif text-3xl font-bold text-accent-gold">2027</div>
                <div className="font-mono text-[9px] text-text-muted uppercase tracking-wider mt-1">
                  Expected<br />Graduation
                </div>
              </div>
            </div>

            {/* Key Coursework */}
            <div className="space-y-4">
              <div className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em]">
                Key Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="font-mono text-[11px] border border-border-color px-3.5 py-1.5 rounded text-text-secondary hover:border-accent-gold hover:text-accent-gold transition-all duration-300 cursor-default"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Schooling Timeline */}
            <div className="space-y-6">
              <div className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-4">
                Schooling Timeline
              </div>
              <div className="relative border-l border-border-color pl-6 ml-2 space-y-8">
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative group text-left">
                    {/* Circle Bullet */}
                    <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-primary border-2 border-accent-gold group-hover:bg-accent-gold transition-colors duration-300" />

                    <div className="timeline-content border border-border-color p-6 rounded bg-tertiary group-hover:border-accent-gold/40 hover:translate-x-1.5 transition-all duration-300">
                      <div className="font-mono text-[10px] text-accent-gold uppercase tracking-[0.15em] mb-1">
                        {item.type}
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-text-primary">
                        {item.school}
                      </h4>
                      <div className="font-mono text-[11px] text-text-muted mb-3">
                        {item.location}
                      </div>
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted border border-border-color px-2.5 py-0.5 rounded">
                          <Calendar className="w-3 h-3" />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent-gold border border-accent-gold/20 px-2.5 py-0.5 bg-accent-gold/5 rounded font-semibold">
                          <Award className="w-3 h-3" />
                          {item.score}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted border border-border-color px-2.5 py-0.5 rounded">
                          {item.board}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
