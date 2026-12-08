import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechLogo from './TechIcons';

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

const FEATURED_LINKS = [
  { label: 'DevPilot', title: 'DevPilot' },
  { label: 'TaskFlow', title: 'TaskFlow' },
  { label: 'Vaani AI Workspace', title: 'Vaani AI Workspace' },
  { label: 'AI-Driven ID Verification', title: 'AI-Driven ID Verification & Card Synthesis' },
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

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10">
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
                    {item.decimals > 0 ? item.value.toFixed(item.decimals) : item.value}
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

        <div className="w-full px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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

        {/* 5 Editorial Information Cards + Core Stack Strip */}
        <div className="w-full px-5 sm:px-8 lg:px-10 mt-16 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {/* 01 — WHO I AM */}
            <div className="md:col-span-2 bg-white border border-[#07080C]/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660]">
                  01 — WHO I AM
                </div>
                <h3 className="font-serif text-xl text-[#080A0E] leading-snug">
                  B.E. CSE Graduate &amp; Builder
                </h3>
                <p className="text-sm leading-relaxed text-[#525660]">
                  I&apos;m a Computer Science &amp; Engineering graduate from Chandigarh University
                  (2023–2026), with a 7.32/10 CGPA. I served as Class Representative for four
                  semesters and completed my Diploma at AIET with 71.81%.
                </p>
              </div>
            </div>

            {/* 02 — WHAT I WORK ON */}
            <div className="md:col-span-2 bg-white border border-[#07080C]/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660]">
                  02 — WHAT I WORK ON
                </div>
                <h3 className="font-serif text-xl text-[#080A0E] leading-snug">
                  Full-Stack &amp; Browser Media
                </h3>
                <p className="text-sm leading-relaxed text-[#525660]">
                  I&apos;m currently working as a Full-Stack Developer Intern at Marvedge, where I
                  contribute to browser-native media tools, React/Next.js interfaces, shared
                  video-core development, testing and web security.
                </p>
              </div>
            </div>

            {/* 03 — WHAT I BUILD */}
            <div className="md:col-span-2 bg-white border border-[#07080C]/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660]">
                  03 — WHAT I BUILD
                </div>
                <h3 className="font-serif text-xl text-[#080A0E] leading-snug">
                  Deterministic Systems
                </h3>
                <p className="text-sm leading-relaxed text-[#525660]">
                  I build practical software systems, including developer tools, task-management
                  workflows, AI-powered workspaces and computer-vision-based verification
                  applications.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#07080C]/10">
                {FEATURED_LINKS.map((item) => (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent('select-core-project', {
                          detail: { title: item.title },
                        })
                      );
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#F4F4F2] text-[#080A0E] hover:bg-[#84AFE5]/25 transition-colors cursor-pointer"
                  >
                    {item.label} →
                  </button>
                ))}
              </div>
            </div>

            {/* 04 — HOW I APPROACH ENGINEERING */}
            <div className="md:col-span-3 bg-white border border-[#07080C]/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660]">
                  04 — HOW I APPROACH ENGINEERING
                </div>
                <h3 className="font-serif text-xl text-[#080A0E] leading-snug">
                  Verify, Don&apos;t Guess
                </h3>
                <p className="text-sm leading-relaxed text-[#525660]">
                  I believe in verifying instead of guessing. I focus on typed code, automated
                  testing, reproducible builds, performance and reliable software architecture.
                </p>
              </div>
            </div>

            {/* 05 — WHAT I AM WORKING TOWARDS */}
            <div className="md:col-span-3 bg-white border border-[#07080C]/10 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660]">
                  05 — WHAT I AM WORKING TOWARDS
                </div>
                <h3 className="font-serif text-xl text-[#080A0E] leading-snug">
                  High-Reliability Product Engineering
                </h3>
                <p className="text-sm leading-relaxed text-[#525660]">
                  I&apos;m working towards becoming a stronger product engineer, building reliable
                  full-stack systems and taking greater ownership of end-to-end software
                  development.
                </p>
              </div>
            </div>
          </div>

          {/* Compact Core Stack Strip */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5] mr-2">
              Core Stack
            </span>
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#11141B] border border-white/10 text-xs font-mono text-[#F4F4F2]"
              >
                <TechLogo name={tech} className="w-3.5 h-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
