import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LetterPortal } from './MotionPrimitives';
import { TechLogo } from './TechIcons';

export default function About({ onOpenContact }) {
  const techStrip = [
    'Python',
    'TypeScript',
    'JavaScript',
    'React',
    'FastAPI',
    'Node.js',
    'PostgreSQL',
    'Docker',
    'Git',
  ];

  return (
    <section id="about" className="bg-[#F2F0E9] text-[#0B3048] py-20 md:py-28 border-y border-[#0B3048]/10">
      <div className="w-full px-[5%] lg:px-[6%]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Heading & Tech Strip */}
          <div className="lg:col-span-4 space-y-6">
            <LetterPortal>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#0B3048] font-semibold text-left">
                01 / About
              </span>
            </LetterPortal>

            <LetterPortal delay={80}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#0B3048] text-left">
                Beyond Writing Code
              </h2>
            </LetterPortal>

            <LetterPortal delay={120}>
              <p className="text-sm text-[#0B3048]/75 leading-relaxed text-justify">
                Full-stack software engineering focused on deterministic systems, privacy-first browser utilities, and clean, verifiable architecture.
              </p>
            </LetterPortal>

            <LetterPortal delay={160}>
              <div className="pt-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0B3048]/60 font-semibold mb-3 text-left">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {techStrip.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#0B3048]/10 text-xs font-medium text-[#0B3048]"
                    >
                      <TechLogo name={tech} className="w-3.5 h-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </LetterPortal>

            <LetterPortal delay={200}>
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3048] border-b-2 border-[#B9F12F] pb-1 hover:text-[#0B3048]/70 transition-colors cursor-pointer"
              >
                <span>Connect with Jitendra</span>
                <ArrowUpRight size={16} />
              </button>
            </LetterPortal>
          </div>

          {/* Right Column: Structured Editorial Subsections */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <LetterPortal>
                <div className="editorial-panel-light rounded-2xl p-6 h-full">
                  <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-[#0B3048] font-bold mb-2.5 text-left">
                    Who I Am
                  </h3>
                  <p className="text-sm text-[#0B3048]/85 leading-relaxed text-justify">
                    I am a Computer Science &amp; Engineering graduate from Chandigarh University (2023–2026) and a Full-Stack Developer Intern at Marvedge. I care deeply about building software that is predictable under load, transparent in its behavior, and straightforward for teams to maintain.
                  </p>
                </div>
              </LetterPortal>

              <LetterPortal delay={80}>
                <div className="editorial-panel-light rounded-2xl p-6 h-full">
                  <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-[#0B3048] font-bold mb-2.5 text-left">
                    What I Work On
                  </h3>
                  <p className="text-sm text-[#0B3048]/85 leading-relaxed text-justify">
                    My day-to-day work spans React and TypeScript interfaces, FastAPI and Node.js backend services, PostgreSQL data modeling, and client-side WebAssembly media engines. At Marvedge, I engineer browser-native tools that process media locally without server-side uploads.
                  </p>
                </div>
              </LetterPortal>
            </div>

            <LetterPortal delay={120}>
              <div className="editorial-panel-light rounded-2xl p-6">
                <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-[#0B3048] font-bold mb-2.5 text-left">
                  What I Build
                </h3>
                <p className="text-sm text-[#0B3048]/85 leading-relaxed text-justify">
                  Across my independent engineering work, I focus on tools with clear, verifiable outcomes:{' '}
                  <a href="#projects" className="font-semibold text-[#0B3048] underline decoration-[#B9F12F] decoration-2 underline-offset-2 hover:text-[#0B3048]/75">
                    DevPilot
                  </a>
                  , a 9-stage deterministic AI developer workspace with AST parsing and Pytest gates;{' '}
                  <a href="#projects" className="font-semibold text-[#0B3048] underline decoration-[#B9F12F] decoration-2 underline-offset-2 hover:text-[#0B3048]/75">
                    TaskFlow
                  </a>
                  , a decoupled task lifecycle platform with PostgreSQL and JWT auth;{' '}
                  <a href="#projects" className="font-semibold text-[#0B3048] underline decoration-[#B9F12F] decoration-2 underline-offset-2 hover:text-[#0B3048]/75">
                    Vaani AI Workspace
                  </a>
                  , a multi-modal thought canvas with Web Audio capture; and{' '}
                  <a href="#projects" className="font-semibold text-[#0B3048] underline decoration-[#B9F12F] decoration-2 underline-offset-2 hover:text-[#0B3048]/75">
                    AI-Driven ID Verification
                  </a>
                  , an offline 300 DPI credential synthesis engine.
                </p>
              </div>
            </LetterPortal>

            <div className="grid sm:grid-cols-2 gap-6">
              <LetterPortal delay={160}>
                <div className="editorial-panel-light rounded-2xl p-6 h-full">
                  <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-[#0B3048] font-bold mb-2.5 text-left">
                    How I Approach Engineering
                  </h3>
                  <p className="text-sm text-[#0B3048]/85 leading-relaxed text-justify">
                    I favor explicit contracts, automated verification gates, and security-by-default—from strict Content Security Policy headers and AES/Fernet credential encryption to deterministic test suites in Pytest and Vitest.
                  </p>
                </div>
              </LetterPortal>

              <LetterPortal delay={200}>
                <div className="editorial-panel-light rounded-2xl p-6 h-full">
                  <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-[#0B3048] font-bold mb-2.5 text-left">
                    What I Am Working Towards
                  </h3>
                  <p className="text-sm text-[#0B3048]/85 leading-relaxed text-justify">
                    I am aiming to join a product-focused engineering team where I can contribute across the full stack, deepen my systems and distributed-architecture skills, and ship reliable software that solves real user problems.
                  </p>
                </div>
              </LetterPortal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
