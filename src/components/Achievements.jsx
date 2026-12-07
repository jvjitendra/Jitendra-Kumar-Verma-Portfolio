import React from 'react';
import { Award, GraduationCap, Trophy, CheckCircle2 } from 'lucide-react';
import { AnimatedCounter, RevealOnScroll } from './MotionPrimitives';

const ACHIEVEMENT_METRICS = [
  { value: 6, decimals: 0, prefix: '', suffix: '', label: 'Certifications' },
  { value: 4, decimals: 0, prefix: '', suffix: '', label: 'Consecutive Semesters as CR' },
  { value: 10, decimals: 0, prefix: 'Top ', suffix: '', label: 'University Exam Ranking' },
  { value: 7.32, decimals: 2, prefix: '', suffix: '/10', label: 'B.E. CGPA' },
  { value: 71.81, decimals: 2, prefix: '', suffix: '%', label: 'Diploma Score' },
  { value: 0, decimals: 0, prefix: '', suffix: '', label: 'Academic Backlogs' },
];

const ACADEMIC_ACHIEVEMENTS = [
  {
    institution: 'Chandigarh University',
    credential: 'B.E. in Computer Science & Engineering (LEET) • 2023–2026',
    score: 'CGPA: 7.32 / 10',
    points: [
      'Secured direct 2nd-year admission (Semester 3) via Lateral Entry (LEET), completing 4-year degree requirements in 3 academic years with zero backlogs.',
      'Elected Class Representative (CR) across 4 consecutive semesters (Semesters 3, 4, 5 & 6), driving student-faculty coordination, lab allocations, and deadline enforcement.',
      'Ranked in Top 10 in university examinations across all semesters.',
      'Coordinated directly with Department Heads (HOD) and senior professors for departmental hackathons, symposiums, and student initiatives.',
    ],
  },
  {
    institution: 'Aryan Institute of Engineering & Technology (AIET)',
    credential: 'Diploma in Engineering • Completed in 2023',
    score: 'Score: 71.81%',
    points: [
      'Elected Class Representative (CR) across all 3 academic years (6 semesters) for my section, coordinating schedules, assignments, and faculty communication.',
      'Ranked in Top 5 students across the entire engineering cohort with consistent academic standing.',
      'Spearheaded organization of departmental cultural functions, technical events, and student symposiums with high commendation from the Principal and HOD.',
    ],
  },
  {
    institution: 'Bharat Singh Public School',
    credential: 'Secondary School Examination (Class X) • CBSE Board',
    score: 'CGPA: 8.2 / 10',
    points: [
      'Appointed Gandhi House Captain & Head: led student body council, organized annual sports, cultural fests, and inter-house debates.',
      'Maintained Top 5 academic standing consecutively from Class 6 through Class 10.',
      'Achieved CGPA: 8.2 / 10 in CBSE Class X Board Examination with distinction in Mathematics and Science.',
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: 'Cloud Computing',
    issuer: 'IIT Kharagpur • NPTEL',
    category: 'Cloud & Infrastructure',
    detail: 'Completed 12-week elite certification covering virtualization, distributed cloud architectures, and service models.',
  },
  {
    title: 'AWS Cloud Technical Essentials',
    issuer: 'Amazon Web Services (AWS) • Coursera',
    category: 'Cloud Platform',
    detail: 'Hands-on mastery of IAM, EC2, S3, VPC networking, and scalable cloud deployment patterns.',
  },
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM • Coursera',
    category: 'Python & AI',
    detail: 'Applied Python engineering, data structures, REST APIs, and analytical workflows.',
  },
  {
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM • Coursera',
    category: 'Frontend Engineering',
    detail: 'Component architecture, state management, hooks, and responsive UI engineering.',
  },
  {
    title: 'Database Management System (DBMS)',
    issuer: 'IIT Kharagpur • NPTEL',
    category: 'Databases',
    detail: 'Relational schema design, normalization, SQL query optimization, and transaction concurrency.',
  },
  {
    title: 'Internet of Things (IoT) & Embedded Systems',
    issuer: 'NITTTR Chandigarh',
    category: 'Systems & Hardware',
    detail: 'Sensor integration, microcontroller interfacing, and real-time telemetry workflows.',
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative bg-[#0B3048] text-[#F2F0E9] py-20 md:py-24 border-t border-[#F2F0E9]/10"
    >
      <div className="w-full px-[5%] lg:px-[6%] space-y-14">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F]">
              <Trophy size={14} />
              <span>Achievements &amp; Recognition</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F2F0E9]">
              Academic Merit, Leadership &amp; Verified Certifications
            </h2>
            <p className="text-sm sm:text-base text-[#F2F0E9]/75 leading-relaxed">
              Consistent academic standing, multi-year student leadership, and industry-recognized technical credentials.
            </p>
          </div>
        </RevealOnScroll>

        {/* Achievement Metrics Strip */}
        <RevealOnScroll delay={60}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACHIEVEMENT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-[#1B243B] border border-[#F2F0E9]/12 p-5 space-y-1.5 hover:border-[#B9F12F]/40 transition-colors"
              >
                <div className="text-2xl sm:text-[1.75rem] font-extrabold text-[#B9F12F] font-mono">
                  <AnimatedCounter
                    value={metric.value}
                    decimals={metric.decimals}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <p className="text-xs text-[#F2F0E9]/75 font-medium leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Academic Achievements */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#F2F0E9]/12 pb-3">
            <GraduationCap size={18} className="text-[#B9F12F]" />
            <h3 className="text-xl font-bold text-[#F2F0E9]">Academic Achievements</h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {ACADEMIC_ACHIEVEMENTS.map((item, idx) => (
              <RevealOnScroll key={item.institution} delay={idx * 70}>
                <div className="h-full rounded-2xl bg-[#1B243B] border border-[#F2F0E9]/12 p-6 space-y-4 flex flex-col justify-between hover:border-[#B9F12F]/35 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-[#F2F0E9]">{item.institution}</h4>
                        <p className="text-xs text-[#F2F0E9]/65 mt-0.5">{item.credential}</p>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#B9F12F]/15 text-[#B9F12F] text-xs font-mono font-semibold">
                        {item.score}
                      </span>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-[#F2F0E9]/10">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#F2F0E9]/80 leading-relaxed">
                          <CheckCircle2 size={14} className="text-[#B9F12F] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* All 6 Certifications */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#F2F0E9]/12 pb-3">
            <div className="flex items-center gap-2.5">
              <Award size={18} className="text-[#B9F12F]" />
              <h3 className="text-xl font-bold text-[#F2F0E9]">Verified Certifications (6)</h3>
            </div>
            <span className="text-xs font-mono text-[#F2F0E9]/55 hidden sm:inline">
              IIT NPTEL • AWS • IBM • NITTTR
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <RevealOnScroll key={cert.title} delay={idx * 50}>
                <div className="h-full rounded-xl bg-[#1B243B] border border-[#F2F0E9]/12 p-5 space-y-2.5 hover:border-[#B9F12F]/40 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#F2F0E9] leading-snug">
                      {cert.title}
                    </h4>
                    <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B3048] border border-[#F2F0E9]/15 text-[#B9F12F]">
                      {cert.category}
                    </span>
                  </div>

                  <p className="text-xs font-mono font-semibold text-[#B9F12F]">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-[#F2F0E9]/75 leading-relaxed">
                    {cert.detail}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
