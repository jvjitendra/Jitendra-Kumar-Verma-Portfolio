const ACHIEVEMENTS = [
  { metric: '7.32 / 10', label: 'B.E. CSE (LEET) • Chandigarh University • 4 Semesters CR • Top 10 • Zero Backlogs' },
  { metric: '71.81%', label: 'Diploma in CSE • AIET • 6 Semesters CR • Top 5' },
  { metric: '8.2 / 10', label: 'Class X • Bharat Singh Public School • Gandhi House Captain & Head • Top 5' },
  { metric: 'Top 10', label: 'Hackathon & Technical Showcase Finalist' },
  { metric: '10 Semesters CR', label: 'Class Representative Leadership (4 Sem B.E. + 6 Sem Diploma)' },
  { metric: '0 Backlogs', label: 'Consistent Academic Standing' },
];

const CERTIFICATIONS = [
  { title: 'Cloud Computing (Elite)', issuer: 'NPTEL • IIT Kharagpur', year: 'Verified' },
  { title: 'Foundation of Cloud IoT & Edge Machine Learning (Elite)', issuer: 'NPTEL • IIT Kanpur', year: 'Verified' },
  { title: 'Internet of Things: Design Concepts and Use Cases', issuer: 'NITTTR Chandigarh • SWAYAM', year: 'Verified' },
  { title: 'Databases & SQL for Data Science with Python (Honours)', issuer: 'Coursera', year: 'Verified' },
  { title: 'Introduction to Databases', issuer: 'Meta • Coursera', year: 'Verified' },
  { title: 'Programming for Everybody (Python)', issuer: 'University of Michigan • Coursera', year: 'Verified' },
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
          {/* Left: Huge Serif Achievement Numbers */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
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

          {/* Right: 6-Row Certification Register */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-t border-b border-white/10">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                className="py-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-[#84AFE5]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="font-serif text-xl text-[#FFFFFF] group-hover:text-[#84AFE5] transition-colors">
                      {cert.title}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9CA3] mt-0.5">
                      {cert.issuer}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#9A9CA3] shrink-0">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
