import { useState } from 'react';
import { EDUCATION_LIST } from '../data/portfolioData';

const [cu, diploma, school] = EDUCATION_LIST;

const MILESTONES = [
  {
    year: '2020',
    degree: school.degree,
    school: school.school,
    location: school.location,
    period: school.period,
    grade: school.grade,
    leadershipRole: school.leadershipRole,
    highlights: school.highlights,
    points: school.points,
  },
  {
    year: '2023',
    degree: diploma.degree,
    school: diploma.school,
    location: diploma.location,
    period: diploma.period,
    grade: diploma.grade,
    leadershipRole: diploma.leadershipRole,
    highlights: diploma.highlights,
    points: diploma.points,
  },
  {
    year: '2026',
    degree: cu.degree,
    school: cu.school,
    location: cu.location,
    period: cu.period,
    grade: cu.grade,
    leadershipRole: cu.leadershipRole,
    highlights: cu.highlights,
    points: cu.points,
  },
  {
    year: '2026+',
    degree: 'Full-Stack Developer Intern',
    school: 'Marvedge',
    location: 'Remote / India',
    period: 'Nov 2026 – Present',
    grade: 'Browser Media & WebAssembly',
    leadershipRole: 'Core Engineering Intern',
    highlights:
      'Shipping client-side WebAssembly media tools, React/Next.js interfaces, and high-throughput web utilities for browser-native video and audio processing.',
    points: [
      'Engineered client-side WebAssembly media pipelines for zero-server-latency browser processing',
      'Built responsive React and Next.js interfaces with strict performance budgets',
      'Optimized high-throughput web utilities and worker-thread execution',
      'Collaborated across product and engineering to ship production media features',
    ],
  },
];

export default function Journey() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = MILESTONES[activeIdx];
  const progress = (activeIdx + 1) / MILESTONES.length;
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
                {/* Outer Ring Dial Hand (r=86 to r=102, clear of center text) */}
                <line
                  x1={130 + 86}
                  y1={130}
                  x2={130 + 102}
                  y2={130}
                  stroke="#0A0B0F"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${progress * 270} 130 130)`}
                  className="transition-transform duration-500 ease-out"
                />
              </svg>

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
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#0A0B0F]/80">
              <span>{current.period}</span>
              <span>•</span>
              <span>{current.location}</span>
              <span>•</span>
              <span className="font-semibold text-[#0A0B0F]">{current.grade}</span>
            </div>

            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0A0B0F] leading-tight">
                {current.degree}
              </h2>
              <p className="font-mono text-sm text-[#0A0B0F]/85 mt-1.5">
                {current.school}
              </p>
            </div>

            {current.leadershipRole && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0B0F] text-[#FFFFFF] font-mono text-xs tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84AFE5]" />
                <span>{current.leadershipRole}</span>
              </div>
            )}

            <p className="text-base leading-relaxed text-[#0A0B0F]/90 max-w-2xl">
              {current.highlights}
            </p>

            <ul className="space-y-2.5 pt-1 max-w-2xl">
              {current.points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#0A0B0F]/85"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0A0B0F] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
