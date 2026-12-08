import { useState } from 'react';
import { EDUCATION_LIST } from '../data/portfolioData';

const [cu, diploma, school] = EDUCATION_LIST;

const MILESTONES = [
  {
    label: 'MILESTONE 01 — EDUCATION',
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
    label: 'MILESTONE 02 — DIPLOMA',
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
    label: 'MILESTONE 03 — GRADUATION',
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
    label: 'MILESTONE 04 — MARVEDGE EXPERIENCE',
    degree: 'Full-Stack Developer Intern',
    school: 'Marvedge',
    location: 'Remote / India',
    period: 'Nov 2026 – Present',
    grade: 'Browser Media & WebAssembly',
    leadershipRole: 'Core Engineering Intern',
    highlights:
      "I'm working as a Full-Stack Developer Intern at Marvedge, shipping client-side WebAssembly media tools, React/Next.js interfaces, and high-throughput web utilities for browser-native video and audio processing.",
    points: [
      'I engineered client-side WebAssembly media pipelines for zero-server-latency browser processing',
      'I built responsive React and Next.js interfaces with strict performance budgets',
      'I optimized high-throughput web utilities and worker-thread execution',
      'I collaborated across product and engineering to ship production media features',
    ],
  },
];

const SPARKLE_POSITIONS = [
  { top: '8%', left: '50%', delay: '0ms' },
  { top: '20%', left: '82%', delay: '60ms' },
  { top: '50%', left: '92%', delay: '110ms' },
  { top: '80%', left: '80%', delay: '150ms' },
  { top: '92%', left: '50%', delay: '90ms' },
  { top: '78%', left: '18%', delay: '130ms' },
  { top: '48%', left: '8%', delay: '40ms' },
  { top: '20%', left: '18%', delay: '170ms' },
];

export default function Journey() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const current = MILESTONES[activeIdx];
  const milestoneNumber = String(activeIdx + 1).padStart(2, '0');
  const progress = (activeIdx + 1) / MILESTONES.length;
  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress * 0.75);
  const isMajorMilestone = activeIdx >= 2;
  const activeSweepDeg = progress * 270;
  const dialTicks = Array.from({ length: 16 }, (_, i) => (i / 15) * 270);

  const handleSelectMilestone = (idx) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    setCelebrationKey((k) => k + 1);
  };

  return (
    <section
      id="journey"
      className="relative bg-[#84AFE5] text-[#0A0B0F] pt-24 pb-44 overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-10 space-y-14">
        <div className="section-label text-[#0A0B0F]">
          <span className="w-1 h-1 rounded-full bg-[#0A0B0F]" />
          <span>06 — Journey</span>
          <span className="section-label-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Circular Timeline Dial */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-72 h-72 flex items-center justify-center">
              {/* Subtle Celebration Effect on Milestone Change */}
              {celebrationKey > 0 && (
                <div
                  key={celebrationKey}
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <div
                    className={`${
                      isMajorMilestone ? 'journey-radial-glow-major inset-2' : 'journey-radial-glow inset-4'
                    } absolute rounded-full`}
                  />
                  <div className="journey-pulse-ring absolute inset-3 rounded-full border border-white/70" />
                  {isMajorMilestone && (
                    <div
                      className="journey-pulse-ring absolute inset-1 rounded-full border border-white/45"
                      style={{ animationDelay: '110ms' }}
                    />
                  )}
                  {SPARKLE_POSITIONS.map((pos, i) => (
                    <span
                      key={i}
                      className={`journey-sparkle absolute rounded-full bg-white ${
                        isMajorMilestone ? 'w-2 h-2' : 'w-1.5 h-1.5'
                      }`}
                      style={{
                        top: pos.top,
                        left: pos.left,
                        animationDelay: pos.delay,
                      }}
                    />
                  ))}
                </div>
              )}

              <svg viewBox="0 0 260 260" className="w-full h-full -rotate-90 relative z-10">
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
                {/* 16 Radial Ticks (r=108 to r=115) */}
                {dialTicks.map((deg, idx) => {
                  const isHighlighted = deg <= activeSweepDeg + 0.5;
                  return (
                    <line
                      key={idx}
                      x1={130 + 108}
                      y1={130}
                      x2={130 + 115}
                      y2={130}
                      stroke={isHighlighted ? '#FFFFFF' : 'rgba(10, 11, 15, 0.24)'}
                      strokeWidth={isHighlighted ? '2' : '1.25'}
                      strokeLinecap="round"
                      transform={`rotate(${deg} 130 130)`}
                      className="transition-colors duration-300"
                    />
                  );
                })}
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

              {/* Center Milestone Number */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0B0F]/70">
                  MILESTONE
                </span>
                <div className="overflow-hidden mt-1 h-10 flex items-center justify-center">
                  <span
                    key={milestoneNumber}
                    className="journey-odometer-roll font-serif text-4xl text-[#080A0E]"
                  >
                    {milestoneNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Milestone Navigation */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
              {MILESTONES.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectMilestone(idx)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-all ${
                      isActive
                        ? 'bg-[#0A0B0F] text-[#FFFFFF] shadow-md ring-2 ring-white/45'
                        : isCompleted
                        ? 'bg-white/65 text-[#0A0B0F] border border-[#0A0B0F]/25 hover:bg-white/85'
                        : 'bg-white/25 text-[#0A0B0F]/75 hover:bg-white/55 hover:text-[#0A0B0F]'
                    }`}
                  >
                    {isCompleted && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0A0B0F]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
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
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#080A0E] leading-tight">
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
