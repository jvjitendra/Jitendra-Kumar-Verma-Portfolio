import React from 'react';
import { GraduationCap, Calendar, Award, FileText, Download, CheckCircle2, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LetterPortal, AnimatedCounter } from './MotionPrimitives';

const EDUCATION_CARDS = [
  {
    degree: 'B.E. in Computer Science & Engineering (LEET)',
    institution: 'Chandigarh University',
    location: 'Mohali, Punjab',
    duration: '2023 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: 7.32,
    scoreDecimals: 2,
    scoreSuffix: '/10',
    badge: 'Class Representative (Sem 3–6)',
    achievements: [
      'Direct second-year admission through LEET with zero backlogs across all semesters',
      'Class Representative for four consecutive semesters (3, 4, 5 and 6)',
      'Ranked in the Top 10 in university examinations across semesters',
      'Managed student-faculty coordination, lab allocations, and academic deadline management',
      'Coordinated with HOD and senior professors for departmental hackathons, symposiums, and student initiatives',
    ],
  },
  {
    degree: 'Diploma in Engineering',
    institution: 'Aryan Institute of Engineering & Technology (AIET)',
    location: 'Bhubaneswar, Odisha',
    duration: 'Completed in 2023',
    scoreLabel: 'Score',
    scoreValue: 71.81,
    scoreDecimals: 2,
    scoreSuffix: '%',
    badge: 'Class Representative (All 3 Years)',
    achievements: [
      'Class Representative across all three academic years (six semesters)',
      'Ranked in the Top 5 in the engineering cohort',
      'Organized cultural functions, technical events, and student symposiums',
      'Coordinated schedules, assignments, faculty communication, and laboratory sessions',
      'Received formal recognition from the Principal and HOD for leadership',
    ],
  },
  {
    degree: 'Secondary School Examination (Class X)',
    institution: 'Bharat Singh Public School',
    location: 'Bokaro, Jharkhand · CBSE Board',
    duration: 'CBSE Class X',
    scoreLabel: 'CGPA',
    scoreValue: 8.2,
    scoreDecimals: 1,
    scoreSuffix: '/10',
    badge: 'Gandhi House Captain & Head',
    achievements: [
      'Served as Gandhi House Captain & Head leading house initiatives',
      'Maintained Top 5 academic standing consistently from Class 6 to Class 10',
      'Led student council activities, annual sports, cultural festivals, and inter-house debates',
      'Earned Distinction in Mathematics and Science',
      'Recognized for discipline, event coordination, and student leadership',
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#F2F0E9] text-[#0B3048] pb-24 md:pb-32 pt-10 border-b border-[#0B3048]/10"
    >
      <div className="w-full px-[5%] lg:px-[6%]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <LetterPortal>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#0B3048] font-semibold">
                05 / Academic Foundation
              </span>
            </LetterPortal>
            <LetterPortal delay={80}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B3048]">
                Education &amp; Campus
              </h2>
            </LetterPortal>
          </div>
          <LetterPortal delay={140}>
            <p className="text-sm text-[#0B3048]/75 max-w-md leading-relaxed text-justify">
              Formal computer science training in algorithms, distributed systems, and full-stack software engineering, paired with consistent academic leadership.
            </p>
          </LetterPortal>
        </div>

        {/* Full-Width Information-Rich Education Cards */}
        <div className="space-y-6">
          {EDUCATION_CARDS.map((edu, idx) => (
            <LetterPortal key={edu.degree} delay={idx * 80}>
              <div className="editorial-panel-light rounded-2xl p-6 sm:p-8 border border-[#0B3048]/10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#0B3048]/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#B9F12F]/12 text-[#B9F12F] flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#0B3048]">
                          {edu.degree}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B9F12F]/25 text-[#0B3048] text-xs font-mono font-semibold">
                          <Award size={12} />
                          {edu.badge}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-[#0B3048]/85">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs font-mono text-[#0B3048]/65">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} className="text-[#B9F12F]" />
                          {edu.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} className="text-[#B9F12F]" />
                          {edu.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Score Counter */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B3048] text-[#F2F0E9] shrink-0 self-start lg:self-center">
                    <div className="text-right">
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-[#F2F0E9]/65">
                        {edu.scoreLabel}
                      </span>
                      <span className="text-2xl font-extrabold font-mono text-[#B9F12F]">
                        <AnimatedCounter
                          value={edu.scoreValue}
                          decimals={edu.scoreDecimals}
                          suffix={edu.scoreSuffix}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Balanced 2-Column Achievement Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-6">
                  {edu.achievements.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-[#0B3048]/80 leading-relaxed">
                      <CheckCircle2 size={16} className="text-[#B9F12F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </LetterPortal>
          ))}
        </div>

        {/* Campus Editorial Photos */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <LetterPortal delay={100}>
            <div className="editorial-panel-light rounded-2xl p-2.5">
              <div className="rounded-xl overflow-hidden aspect-[4/5] bg-[#0B3048]">
                <img
                  src={PERSONAL_INFO.photos.campusMilestone}
                  alt="Chandigarh University Campus Milestone"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </LetterPortal>
          <LetterPortal delay={180}>
            <div className="editorial-panel-light rounded-2xl p-2.5">
              <div className="rounded-xl overflow-hidden aspect-[4/5] bg-[#0B3048]">
                <img
                  src={PERSONAL_INFO.photos.campusSitting}
                  alt="Chandigarh University Campus"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </LetterPortal>
        </div>

        {/* Dedicated Resume Download Card */}
        <LetterPortal delay={200}>
          <div className="mt-12 editorial-panel-light rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#B9F12F]/12 text-[#B9F12F] flex items-center justify-center shrink-0">
                <FileText size={22} />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0B3048] font-semibold">
                  Curriculum Vitae
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0B3048] mt-0.5">
                  Download Jitendra&apos;s Resume
                </h3>
                <p className="text-sm text-[#0B3048]/75 mt-1">
                  Available in ATS-friendly PDF and editable DOCX formats.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/documents/Jitendra_Resume.pdf"
                download="Jitendra_Kumar_Verma_Resume.pdf"
                className="btn-emerald px-5 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
              <a
                href="/documents/Jitendra_Resume.docx"
                download="Jitendra_Kumar_Verma_Resume.docx"
                className="px-5 py-3 rounded-xl bg-[#0B3048] text-[#F2F0E9] hover:bg-[#1C253D] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Download size={16} className="text-[#B9F12F]" />
                <span>Download DOCX</span>
              </a>
            </div>
          </div>
        </LetterPortal>
      </div>
    </section>
  );
}
