import React from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { TechLogo } from './TechIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AnimatedCounter, KineticText, MagneticButton } from './MotionPrimitives';

export default function Hero({ onOpenContact }) {
  const coreStack = [
    'React',
    'TypeScript',
    'JavaScript',
    'Python',
    'Java',
    'C++',
    'FastAPI',
    'Flask',
    'Node.js',
    'PostgreSQL',
    'Tailwind CSS',
    'Vite',
    'Docker',
    'Vitest',
    'Pytest',
    'WebAssembly',
    'Web Workers',
    'Git',
    'GitHub',
  ];

  const verifiedStats = [
    { value: 6, suffix: '+', label: 'Featured Systems' },
    { value: 8, suffix: '', label: 'Technical Domains' },
    { value: 6, suffix: '', label: 'Verified Certifications' },
    { value: 2026, suffix: '', label: 'B.E. CSE Graduate' },
  ];

  return (
    <section className="relative bg-[#0B3048] text-[#F2F0E9] pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[#F2F0E9]/10">
      <div className="w-full px-[5%] lg:px-[6%]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F]">
              <span>Full-Stack Developer</span>
              <span className="text-[#F2F0E9]/30">/</span>
              <span>Software Engineer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[#F2F0E9]">
              <KineticText text="Building intelligent products and reliable full-stack systems." />
            </h1>

            <p className="text-base sm:text-lg text-[#F2F0E9]/85 max-w-2xl leading-relaxed">
              I&apos;m <strong className="text-[#F2F0E9] font-semibold">Jitendra Kumar Verma</strong>, a Computer Science &amp; Engineering graduate from{' '}
              <strong className="text-[#F2F0E9] font-semibold">Chandigarh University (2023–2026)</strong> and a{' '}
              <strong className="text-[#B9F12F] font-semibold">Full-Stack Developer Intern at Marvedge</strong> since November 2026. I work across{' '}
              <strong className="text-[#F2F0E9] font-semibold">frontend engineering, backend development, and browser-based media processing</strong>, building applications that are practical, responsive, and performance-focused while engineering structured software systems, AI-powered workflows, automated tests, and{' '}
              <strong className="text-[#F2F0E9] font-semibold">clean, usable, and maintainable products</strong>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B9F12F] text-[#0B3048] font-bold text-sm hover:bg-[#F2F0E9] transition-colors cursor-pointer"
                >
                  Start a Conversation
                  <ArrowRight size={16} />
                </button>
              </MagneticButton>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F2F0E9]/25 text-[#F2F0E9] font-semibold text-sm hover:border-[#B9F12F] hover:text-[#B9F12F] transition-colors"
              >
                Explore Projects
              </a>

              <a
                href="/documents/Jitendra_Resume.pdf"
                download="Jitendra_Kumar_Verma_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F2F0E9]/10 text-[#F2F0E9] font-semibold text-sm hover:bg-[#F2F0E9]/20 transition-colors"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>

            {/* Social & Location Bar */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#F2F0E9]/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#B9F12F]" />
                Chandigarh, India
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#B9F12F] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#B9F12F] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Circular Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] flex flex-col items-center gap-5">
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[416px] lg:h-[416px] aspect-square rounded-full overflow-hidden border-2 border-[#B9F12F]/40 shadow-[0_0_40px_rgba(185,241,47,0.16)] bg-[#1B243B]">
                <img
                  src="/assets/dp_picture.jpeg"
                  alt="Jitendra Kumar Verma"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="w-full rounded-2xl px-5 py-4 border border-[#F2F0E9]/15 bg-[#1B243B] shadow-xl flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#F2F0E9]">Jitendra Kumar Verma</p>
                  <p className="text-xs text-[#F2F0E9]/70">Full-Stack Developer Intern • Marvedge</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#B9F12F]/15 text-[#B9F12F] text-[11px] font-mono font-semibold">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Verified Statistics & Core Stack Strip */}
        <div className="mt-14 pt-8 border-t border-[#F2F0E9]/12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {verifiedStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#B9F12F] font-mono">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs uppercase tracking-wider text-[#F2F0E9]/70 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#F2F0E9]/10 flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-[#F2F0E9]/55 mr-2">
            Core Stack:
          </span>
          {coreStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F2F0E9]/8 border border-[#F2F0E9]/12 text-xs font-mono text-[#F2F0E9]/85"
            >
              <TechLogo name={tech} className="w-3.5 h-3.5 shrink-0" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
