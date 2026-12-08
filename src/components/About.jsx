import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TechLogo } from './TechIcons';
import { AnimatedCounter } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const COUNTERS = [
  { value: 7.32, decimals: 2, label: 'CGPA' },
  { value: 6, decimals: 0, label: 'Featured Projects' },
  { value: 4, decimals: 0, label: 'Semesters CR' },
  { value: 6, decimals: 0, label: 'Certifications' },
];

const ABOUT_FACTS = [
  { label: 'Based in', value: 'Chandigarh, India' },
  { label: 'Graduated from', value: 'Chandigarh University' },
  { label: 'Batch', value: '2023–2026' },
  { label: 'CGPA', value: '7.32 / 10' },
  { label: 'Interned at', value: 'Marvedge' },
  { label: 'Focus', value: 'Full-Stack & Browser Media' },
];

const CORE_STACK = [
  'Python',
  'TypeScript',
  'React',
  'FastAPI',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'Vitest',
  'Pytest',
  'Docker',
];

export default function About() {
  const sectionRef = useRef(null);
  const archRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Animate counters when entering Why Me
      COUNTERS.forEach((item, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: item.value,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = item.decimals > 0 ? obj.val.toFixed(item.decimals) : Math.round(obj.val).toString();
          },
        });
      });

      // Shrink arch slightly on scroll
      if (archRef.current) {
        gsap.fromTo(
          archRef.current,
          { scale: 1.03, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: archRef.current,
              start: 'top 80%',
              end: 'top 30%',
              scrub: 0.6,
            },
          }
        );
      }

      // 3D door-opening transition
      if (doorLeftRef.current && doorRightRef.current) {
        gsap.to(doorLeftRef.current, {
          rotateY: -78,
          opacity: 0.15,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.8,
          },
        });
        gsap.to(doorRightRef.current, {
          rotateY: 78,
          opacity: 0.15,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative z-20">
      {/* 02A. WHY ME / THE DOOR (#84AFE5) */}
      <section className="relative bg-[#84AFE5] text-[#0A0B0F] pt-20 pb-28 overflow-hidden">
        {/* Faint 4-column grid */}
        <div
          className="absolute inset-0 max-w-7xl mx-auto grid grid-cols-4 pointer-events-none opacity-20"
          aria-hidden="true"
        >
          <div className="border-r border-[#0A0B0F]/30" />
          <div className="border-r border-[#0A0B0F]/30" />
          <div className="border-r border-[#0A0B0F]/30" />
          <div />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <div className="section-label text-[#0A0B0F] mb-10">
            <span className="w-1 h-1 rounded-full bg-[#0A0B0F]" />
            <span>02 — Why Me</span>
            <span className="section-label-line" />
          </div>

          {/* Huge outlined WHY */}
          <div className="text-center select-none pointer-events-none mb-8">
            <span className="font-serif text-[22vw] sm:text-[18vw] leading-[0.82] tracking-tighter text-outline-dark block">
              WHY
            </span>
          </div>

          {/* Rounded Arch with 4 animated counters */}
          <div
            ref={archRef}
            className="max-w-3xl mx-auto rounded-t-[160px] rounded-b-3xl bg-[#07080C] text-[#F4F4F2] px-8 py-14 sm:px-12 sm:py-16 shadow-[0_30px_90px_rgba(7,8,12,0.35)] border border-white/10"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
              {COUNTERS.map((item, idx) => (
                <div key={item.label} className="space-y-2">
                  <div
                    ref={(el) => {
                      counterRefs.current[idx] = el;
                    }}
                    className="font-serif text-4xl sm:text-5xl text-[#FFFFFF] tracking-tight"
                  >
                    <AnimatedCounter value={item.value} decimals={item.decimals} />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A9CA3]">
              <span>Scroll to open the door</span>
              <span aria-hidden="true">↓</span>
            </div>
          </div>
        </div>

        {/* 5-Tile Editorial Grid + Core Stack Strip (SL.DEVSPACE light aesthetic) */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
          <div className="rounded-3xl bg-[#F4F4F2] text-[#07080C] p-6 sm:p-10 border border-[#07080C]/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. WHO I AM */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  01 — Who I Am
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  B.E. CSE Graduate &amp; Builder
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Chandigarh University CSE (LEET, 2023–2026) graduate with a 7.32/10 CGPA,
                  4-semester Class Representative, and zero backlogs. Previously completed a
                  Diploma in AIET (71.81%, 6-semester CR).
                </p>
              </div>

              {/* 2. WHAT I WORK ON */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  02 — What I Work On
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Full-Stack &amp; Browser Media
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Full-Stack Developer Intern at Marvedge (Nov 2026 – Present), shipping
                  client-side MP4-to-GIF, GIF Compressor, and Favicon Generator tools alongside
                  shared video core, Vitest QA, and CSP security.
                </p>
              </div>

              {/* 3. WHAT I BUILD */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  03 — What I Build
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Deterministic Systems
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  From AST-driven code tools to real-time AI workspaces:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'DevPilot',
                    'TaskFlow',
                    'Vaani AI Workspace',
                    'AI-Driven ID Verification',
                  ].map((name) => (
                    <a
                      key={name}
                      href="#projects"
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#84AFE5]/20 text-[#07080C] hover:bg-[#84AFE5]/40 transition-colors"
                    >
                      {name}
                    </a>
                  ))}
                </div>
              </div>

              {/* 4. HOW I APPROACH ENGINEERING */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3 md:col-span-1 lg:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  04 — How I Approach Engineering
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Verify, Don&apos;t Guess
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Offload heavy media work to Web Workers, enforce strict CSP nonces and
                  typed boundaries, and back every feature with Pytest, Vitest, and browser
                  smoke tests.
                </p>
              </div>

              {/* 5. WHAT I AM WORKING TOWARDS */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3 md:col-span-1 lg:col-span-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  05 — What I Am Working Towards
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  High-Reliability Product Engineering
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Joining a product engineering team where I can own end-to-end full-stack
                  architecture—combining clean React/TypeScript interfaces, resilient FastAPI
                  and Node.js backends, and privacy-first browser-native capabilities.
                </p>
              </div>
            </div>

            {/* Compact Core Stack Strip */}
            <div className="bg-white border border-[#07080C]/10 rounded-2xl px-5 py-4 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#07080C]/60 mr-2">
                Core Stack
              </span>
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F4F2] border border-[#07080C]/10 text-xs font-medium text-[#07080C]"
                >
                  <TechLogo name={tech} className="w-3.5 h-3.5" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02B. 3D DOOR + ABOUT (#07080C) */}
      <section
        id="about"
        className="relative bg-[#07080C] text-[#F4F4F2] py-28 overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {/* 3D Door Panels */}
        <div
          ref={doorLeftRef}
          className="hidden lg:block absolute top-0 left-0 w-1/2 h-24 bg-[#84AFE5]/15 origin-left pointer-events-none"
          aria-hidden="true"
        />
        <div
          ref={doorRightRef}
          className="hidden lg:block absolute top-0 right-0 w-1/2 h-24 bg-[#84AFE5]/15 origin-right pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Arch-framed portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border border-white/15 bg-[#11141B] shadow-2xl">
              <img
                src="/assets/curated/hero_cu_sitting.jpg"
                alt="Jitendra Kumar Verma at Chandigarh University"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: About Me + 6-fact grid */}
          <div className="lg:col-span-7 space-y-8">
            <div className="section-label text-[#9A9CA3]">
              <span className="section-label-dot" />
              <span>About me</span>
              <span className="section-label-line" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF] leading-tight">
              Engineering systems with{' '}
              <span className="italic font-normal text-[#84AFE5]">clarity &amp; discipline.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#9A9CA3]">
              I&apos;m a Computer Science &amp; Engineering graduate from Chandigarh University
              (2023–2026) and a Full-Stack Developer Intern at Marvedge. I focus on deterministic
              developer tooling, AST-driven code engines, and browser-native media workflows.
            </p>

            {/* 6-fact grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 border-t border-white/10">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5]">
                    {fact.label}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-[#F4F4F2]">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 5-Tile Editorial Grid + Core Stack Strip (SL.DEVSPACE light aesthetic) */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
          <div className="rounded-3xl bg-[#F4F4F2] text-[#07080C] p-6 sm:p-10 border border-[#07080C]/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. WHO I AM */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  01 — Who I Am
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  B.E. CSE Graduate &amp; Builder
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Chandigarh University CSE (LEET, 2023–2026) graduate with a 7.32/10 CGPA,
                  4-semester Class Representative, and zero backlogs. Previously completed a
                  Diploma in AIET (71.81%, 6-semester CR).
                </p>
              </div>

              {/* 2. WHAT I WORK ON */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  02 — What I Work On
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Full-Stack &amp; Browser Media
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Full-Stack Developer Intern at Marvedge (Nov 2026 – Present), shipping
                  client-side MP4-to-GIF, GIF Compressor, and Favicon Generator tools alongside
                  shared video core, Vitest QA, and CSP security.
                </p>
              </div>

              {/* 3. WHAT I BUILD */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  03 — What I Build
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Deterministic Systems
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  From AST-driven code tools to real-time AI workspaces:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'DevPilot',
                    'TaskFlow',
                    'Vaani AI Workspace',
                    'AI-Driven ID Verification',
                  ].map((name) => (
                    <a
                      key={name}
                      href="#projects"
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#84AFE5]/20 text-[#07080C] hover:bg-[#84AFE5]/40 transition-colors"
                    >
                      {name}
                    </a>
                  ))}
                </div>
              </div>

              {/* 4. HOW I APPROACH ENGINEERING */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3 md:col-span-1 lg:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  04 — How I Approach Engineering
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  Verify, Don&apos;t Guess
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Offload heavy media work to Web Workers, enforce strict CSP nonces and
                  typed boundaries, and back every feature with Pytest, Vitest, and browser
                  smoke tests.
                </p>
              </div>

              {/* 5. WHAT I AM WORKING TOWARDS */}
              <div className="bg-white border border-[#07080C]/10 rounded-2xl p-6 space-y-3 md:col-span-1 lg:col-span-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B6EA5]">
                  05 — What I Am Working Towards
                </p>
                <h3 className="font-serif text-2xl text-[#07080C]">
                  High-Reliability Product Engineering
                </h3>
                <p className="text-sm leading-relaxed text-[#07080C]/75">
                  Joining a product engineering team where I can own end-to-end full-stack
                  architecture—combining clean React/TypeScript interfaces, resilient FastAPI
                  and Node.js backends, and privacy-first browser-native capabilities.
                </p>
              </div>
            </div>

            {/* Compact Core Stack Strip */}
            <div className="bg-white border border-[#07080C]/10 rounded-2xl px-5 py-4 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#07080C]/60 mr-2">
                Core Stack
              </span>
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F4F2] border border-[#07080C]/10 text-xs font-medium text-[#07080C]"
                >
                  <TechLogo name={tech} className="w-3.5 h-3.5" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
