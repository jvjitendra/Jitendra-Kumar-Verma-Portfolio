const ACHIEVEMENTS = [
  { metric: '7.32 / 10', label: 'B.E. CSE (LEET) • Chandigarh University • 4 Semesters CR • Top 10 • Zero Backlogs' },
  { metric: '71.81%', label: 'Diploma in CSE • AIET • 6 Semesters CR • Top 5' },
  { metric: '8.2 / 10', label: 'Class X • Bharat Singh Public School • Gandhi House Captain & Head • Top 5' },
  { metric: 'Top 10', label: 'Hackathon & Technical Showcase Finalist' },
  { metric: '10 Semesters CR', label: 'Class Representative Leadership (4 Sem B.E. + 6 Sem Diploma)' },
  { metric: '0 Backlogs', label: 'Consistent Academic Standing' },
];

const ACADEMIC_CARDS = [
  {
    institution: 'Chandigarh University',
    degree: 'B.E. Computer Science & Engineering (LEET)',
    score: '7.32 / 10 CGPA',
    highlights: ['4 Semesters Class Representative', 'Top 10 Academic Standing', 'Zero Backlogs'],
  },
  {
    institution: 'AIET',
    degree: 'Diploma in Computer Science & Engineering',
    score: '71.81%',
    highlights: ['6 Semesters Class Representative', 'Top 5 Merit Rank', 'Strong Core CS Foundation'],
  },
  {
    institution: 'Bharat Singh Public School',
    degree: 'Class X (Secondary)',
    score: '8.2 / 10 CGPA',
    highlights: ['Gandhi House Captain & Head', 'Top 5 Class Rank', 'Leadership & Discipline'],
  },
];

const CERTIFICATIONS = [
  {
    title: 'Cloud Computing (Elite)',
    issuer: 'NPTEL • IIT Kharagpur',
    year: 'Verified',
    description: 'Distributed cloud architectures, virtualization, resource management, and cloud security models.',
  },
  {
    title: 'Foundation of Cloud IoT & Edge Machine Learning (Elite)',
    issuer: 'NPTEL • IIT Kanpur',
    year: 'Verified',
    description: 'Edge computing pipelines, IoT telemetry, and deploying lightweight ML models on constrained devices.',
  },
  {
    title: 'Internet of Things: Design Concepts and Use Cases',
    issuer: 'NITTTR Chandigarh • SWAYAM',
    year: 'Verified',
    description: 'Sensor networks, embedded protocols, and end-to-end IoT system design for real-world automation.',
  },
  {
    title: 'Databases & SQL for Data Science with Python (Honours)',
    issuer: 'Coursera',
    year: 'Verified',
    description: 'Relational schema design, complex SQL queries, joins, and Python database integration for analytics.',
  },
  {
    title: 'Introduction to Databases',
    issuer: 'Meta • Coursera',
    year: 'Verified',
    description: 'Database normalization, CRUD operations, indexing, and structured data modeling.',
  },
  {
    title: 'Programming for Everybody (Python)',
    issuer: 'University of Michigan • Coursera',
    year: 'Verified',
    description: 'Core Python programming fundamentals, control flow, functions, and data structures.',
  },
];

export default function Recognition() {
  return (
    <section
      id="recognition"
      className="relative bg-[#07080C] text-[#F4F4F2] pt-24 pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-14">
        <div className="section-label text-[#9A9CA3]">
          <span className="section-label-dot" />
          <span>07 — Recognition</span>
          <span className="section-label-line" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
          The numbers, and the paper
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: 6 Achievement Metric Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.metric}
                className="p-6 rounded-2xl border border-white/10 bg-[#11141B] space-y-2"
              >
                <div className="font-serif text-3xl sm:text-4xl text-[#84AFE5]">
                  {item.metric}
                </div>
                <div className="text-xs sm:text-sm text-[#9A9CA3] leading-relaxed">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Right: 6-Row Certification Register with Descriptions */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-t border-b border-white/10">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                className="py-5 flex items-start justify-between gap-4 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-[#84AFE5] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="font-serif text-xl text-[#FFFFFF] group-hover:text-[#84AFE5] transition-colors">
                      {cert.title}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9CA3] mt-0.5">
                      {cert.issuer}
                    </div>
                    <p className="text-xs sm:text-sm text-[#9A9CA3]/90 mt-1.5 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#84AFE5] shrink-0 pt-1">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Detailed Academic Achievement Cards */}
        <div className="pt-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#84AFE5] mb-6">
            Academic Milestones
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACADEMIC_CARDS.map((card) => (
              <div
                key={card.institution}
                className="p-6 rounded-2xl border border-white/10 bg-[#11141B] flex flex-col justify-between space-y-4 hover:border-[#84AFE5]/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#84AFE5]">
                    {card.score}
                  </div>
                  <h4 className="font-serif text-2xl text-[#FFFFFF]">
                    {card.institution}
                  </h4>
                  <p className="text-sm text-[#9A9CA3]">{card.degree}</p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-white/10 text-xs text-[#F4F4F2]/85">
                  {card.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84AFE5] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
