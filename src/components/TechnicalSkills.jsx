import React from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  CheckCircle2,
  Wrench,
  ShieldCheck,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { AnimatedCounter, LetterPortal } from './MotionPrimitives';
import { TechLogo } from './TechIcons';

const CATEGORY_ICONS = {
  'Programming Languages': Code2,
  'Frontend Development': Layout,
  'Backend Development': Server,
  Databases: Database,
  'AI & Intelligent Applications': Sparkles,
  'Testing & Quality Assurance': CheckCircle2,
  'Developer Tools & Deployment': Wrench,
  'Security & Performance': ShieldCheck,
};

export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      className="bg-[#F2F0E9] text-[#0B3048] py-24 md:py-32 border-t border-[#0B3048]/10"
    >
      <div className="w-full px-[5%] lg:px-[6%]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <LetterPortal>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#0B3048] bg-[#B9F12F] px-3 py-1 rounded-md font-bold">
                04 / Capabilities
              </span>
            </LetterPortal>
            <LetterPortal delay={80}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B3048]">
                Technical Stack
              </h2>
            </LetterPortal>
          </div>
          <LetterPortal delay={140}>
            <p className="text-sm text-[#0B3048]/75 max-w-md leading-relaxed">
              Languages, frameworks, databases, and engineering tools across{' '}
              <AnimatedCounter value={8} className="font-mono font-bold text-[#0B3048] bg-[#B9F12F]/50 px-1.5 py-0.5 rounded" />{' '}
              core capability domains.
            </p>
          </LetterPortal>
        </div>

        {/* 8-Category Capability Matrix */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const IconComponent = CATEGORY_ICONS[group.category] || Code2;
            return (
              <LetterPortal key={group.category || idx} delay={idx * 60}>
                <div className="editorial-panel-light rounded-2xl p-6 h-full flex flex-col justify-between border border-[#0B3048]/12 bg-white/60 hover:border-[#0B3048]/40 transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-[#0B3048]/10">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B3048] text-[#B9F12F] shrink-0">
                          <IconComponent size={16} />
                        </span>
                        <h3 className="text-sm font-bold tracking-tight text-[#0B3048] leading-snug">
                          {group.category}
                        </h3>
                      </div>
                      <span className="text-xs font-mono text-[#0B3048]/60 font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                    </div>

                    {group.description && (
                      <p className="text-xs text-[#0B3048]/70 leading-relaxed mb-4">
                        {group.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {(group.skills || group.items || []).map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F2F0E9] border border-[#0B3048]/12 text-xs font-medium text-[#0B3048]/90 hover:bg-[#B9F12F] hover:text-[#0B3048] hover:border-[#0B3048]/30 transition-colors"
                        >
                          <TechLogo name={item} className="w-3.5 h-3.5 shrink-0" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </LetterPortal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
