import { useState } from 'react';

const MILESTONES = [
  {
    year: '2020',
    title: 'Class X — Bharat Singh Public School',
    subtitle: 'Foundation • 8.2 / 10 CGPA',
    detail:
      'Completed secondary education with strong analytical fundamentals in mathematics and computing.',
  },
  {
    year: '2023',
    title: 'Diploma in CSE — AIET',
    subtitle: '71.81% • Core Engineering',
    detail:
      'Built foundational systems knowledge across data structures, relational databases, and web engineering.',
  },
  {
    year: '2026',
    title: 'B.E. CSE — Chandigarh University',
    subtitle: '7.32 / 10 CGPA • 4 Semesters CR',
    detail:
      'Graduated in Computer Science & Engineering (2023–2026), served 4 semesters as Class Representative, and led flagship full-stack capstones.',
  },
  {
    year: '2026+',
    title: 'Marvedge — Full-Stack Developer Intern',
    subtitle: 'Nov 2026 – Present • Browser Media',
    detail:
      'Shipping client-side WebAssembly media tools, React/Next.js interfaces, and high-throughput web utilities.',
  },
];

export default function Journey() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = MILESTONES[activeIdx];
  const progress = (activeIdx + 1) / MILESTONES.length;
  const handAngle = -90 + progress * 270;
  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress * 0.75);

  return (
    <section
      id="journey"
      className="relative bg-[#84AFE5] text-[#0A0B0F] pt-24 pb-44 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-14">
        <div className="section-label text-[#0A0B0F]">
          <span className="w-1 h-1 rounded-full bg-[#0A0B0F]" />
          <span>06 — Journey</span>
          <span className="section-label-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Circular Timeline Dial */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-72 h-72 flex items-center justify-center">
              <svg viewBox="0 0 260 260" className="w-full h-full -rotate-90">
                {/* Track */}
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="rgba(10, 11, 15, 0.16)"
                  strokeWidth="3"
                />
                {/* White Progress Arc */}
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>

              {/* Rotating Black Hand */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${handAngle}deg)` }}
              >
                <div className="w-24 h-0.5 bg-[#0A0B0F] origin-left translate-x-12 rounded-full" />
              </div>

              {/* Center Year */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0B0F]/70">
                  Milestone
                </span>
                <span className="font-serif text-4xl text-[#0A0B0F] mt-1">
                  {current.year}
                </span>
              </div>
            </div>

            {/* Year Ticks */}
            <div className="flex items-center gap-3 mt-6">
              {MILESTONES.map((item, idx) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all ${
                    idx === activeIdx
                      ? 'bg-[#0A0B0F] text-[#FFFFFF]'
                      : 'bg-white/30 text-[#0A0B0F] hover:bg-white/60'
                  }`}
                >
                  {item.year}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Milestone Crossfade */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#0A0B0F]/75">
              {current.subtitle}
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#0A0B0F] leading-tight">
              {current.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#0A0B0F]/85 max-w-2xl">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
