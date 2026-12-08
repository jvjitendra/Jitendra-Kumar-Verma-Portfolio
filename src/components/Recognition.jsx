import { AnimatedCounter } from './MotionPrimitives';
import { FirstVisitText } from './FirstVisitReveal';

const ACHIEVEMENTS = [
  { value: 7.32, decimals: 2, suffix: ' / 10', metric: '7.32 / 10', label: 'B.E. CSE (LEET) • Chandigarh University • 4 Semesters CR • Top 10 • Zero Backlogs' },
  { value: 71.81, decimals: 2, suffix: '%', metric: '71.81%', label: 'Diploma in CSE • AIET • 6 Semesters CR • Top 5' },
  { value: 8.2, decimals: 1, suffix: ' / 10', metric: '8.2 / 10', label: 'Class X • Bharat Singh Public School • Gandhi House Captain & Head • Top 5' },
  { value: 10, decimals: 0, prefix: 'Top ', metric: 'Top 10', label: 'Hackathon & Technical Showcase Finalist' },
  { value: 10, decimals: 0, suffix: ' Semesters CR', metric: '10 Semesters CR', label: 'Class Representative Leadership (4 Sem B.E. + 6 Sem Diploma)' },
  { value: 0, decimals: 0, suffix: ' Backlogs', metric: '0 Backlogs', label: 'Consistent Academic Standing' },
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
      <div className="w-full px-5 sm:px-8 lg:px-10 space-y-14">
        <div className="section-label text-[#9A9CA3]">
          <span className="section-label-dot" />
          <span>07 — Recognition</span>
          <span className="section-label-line" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
          <FirstVisitText text="The numbers, and the paper" />
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: 6 Achievement Metric Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.metric}
                className="relative overflow-hidden group p-6 rounded-2xl border border-white/10 bg-[#11141B] space-y-2 transition-colors duration-300 hover:border-[#84AFE5]/40"
              >
                <div
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#84AFE5]/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative font-serif text-3xl sm:text-4xl text-[#84AFE5]">
                  <AnimatedCounter
                    value={item.value}
                    decimals={item.decimals}
                    prefix={item.prefix || ''}
                    suffix={item.suffix || ''}
                  />
                </div>
                <div className="relative text-xs sm:text-sm text-[#9A9CA3] leading-relaxed">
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
                className="relative py-5 flex items-start justify-between gap-4 group"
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
                <span
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#84AFE5]/80 via-[#84AFE5]/35 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
