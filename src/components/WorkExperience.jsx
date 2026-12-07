import React from 'react';
import { ArrowUpRight, Briefcase, CheckCircle2, Cpu, Layers, Shield, Sparkles, Users } from 'lucide-react';
import { AnimatedCounter, LetterPortal } from './MotionPrimitives';

const INDIVIDUAL_CONTRIBUTIONS = [
  {
    title: 'MP4 to GIF Engine',
    metric: 'Client-Side FFmpeg.wasm',
    description:
      'Built a browser-native MP4-to-GIF conversion pipeline with custom FPS, resolution scaling, and palette optimization without server uploads.',
  },
  {
    title: 'GIF Compressor',
    metric: (
      <>
        ~<AnimatedCounter value={450.4} decimals={1} /> KB →{' '}
        <AnimatedCounter value={61.2} decimals={1} /> KB (~
        <AnimatedCounter value={86} />%)
      </>
    ),
    description:
      'Engineered an adaptive lossy/palette-reduction GIF compressor achieving ~86% size reduction on sample benchmarks while preserving visual clarity.',
  },
  {
    title: 'Favicon Generator',
    metric: 'Multi-Size Bundle Export',
    description:
      'Developed an instant favicon & app-icon generator producing crisp ICO/PNG assets across standard browser, iOS, and Android dimensions.',
  },
];

const SHARED_CONTRIBUTIONS = [
  {
    icon: Cpu,
    title: 'Shared Video Core',
    description:
      'Collaborated on reusable WebAssembly media processing utilities, worker lifecycle management, and memory-safe buffer cleanup.',
  },
  {
    icon: Layers,
    title: 'QA & Engineering',
    description:
      'Contributed to cross-browser regression testing, edge-case validation for large media files, and responsive UI polish.',
  },
  {
    icon: Shield,
    title: 'Security & Privacy',
    description:
      'Enforced zero-upload client-side execution so user media stays strictly within the local browser sandbox.',
  },
];

export default function WorkExperience() {
  return (
    <section id="experience" className="bg-[#1C253D] text-[#F2F0E9] py-20 md:py-24 relative overflow-hidden">
      <div className="w-full px-[5%] lg:px-[6%]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <LetterPortal>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F] font-semibold">
                02 / Experience
              </span>
            </LetterPortal>
            <LetterPortal delay={80}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F2F0E9]">
                Professional Engineering
              </h2>
            </LetterPortal>
          </div>
          <LetterPortal delay={140}>
            <p className="text-sm text-[#F2F0E9]/70 max-w-md leading-relaxed">
              Production engineering experience building privacy-first, browser-native media tools and full-stack web workflows.
            </p>
          </LetterPortal>
        </div>

        {/* Marvedge Case-Study Container */}
        <LetterPortal>
          <div className="rounded-3xl bg-[#0B3048] border border-[#F2F0E9]/12 p-6 sm:p-10 lg:p-12 shadow-2xl">
            {/* Role Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#F2F0E9]/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#B9F12F]/15 border border-[#B9F12F]/40 flex items-center justify-center text-[#B9F12F] shrink-0">
                  <Briefcase size={22} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F0E9]">
                      Marvedge
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#B9F12F]/15 border border-[#B9F12F]/35 text-xs font-mono text-[#F2F0E9]">
                      November 2026 – Present
                    </span>
                  </div>
                  <p className="text-base font-medium text-[#B9F12F] mt-1">
                    Full-Stack Developer Intern
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'FFmpeg.wasm', 'Canvas API', 'Tailwind CSS'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-[#1C253D] border border-[#F2F0E9]/12 text-xs font-mono text-[#F2F0E9]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Two-Tier Contributions */}
            <div className="grid lg:grid-cols-12 gap-8 pt-10">
              {/* Individual Contributions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#B9F12F]">
                  <Sparkles size={15} />
                  <span>Individual Contributions</span>
                </div>

                <div className="space-y-4">
                  {INDIVIDUAL_CONTRIBUTIONS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#1C253D]/60 border border-[#F2F0E9]/10 p-5 hover:border-[#B9F12F]/45 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-base font-bold text-[#F2F0E9] flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-[#B9F12F]" />
                          {item.title}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#B9F12F]/15 text-[11px] font-mono text-[#F2F0E9]">
                          {item.metric}
                        </span>
                      </div>
                      <p className="text-sm text-[#F2F0E9]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shared / Team Contributions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#F2F0E9]/85">
                  <Users size={15} className="text-[#B9F12F]" />
                  <span>Shared &amp; Team Contributions</span>
                </div>

                <div className="space-y-4">
                  {SHARED_CONTRIBUTIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl bg-[#1C253D]/40 border border-[#F2F0E9]/10 p-5"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-[#B9F12F]/15 text-[#B9F12F] flex items-center justify-center">
                            <Icon size={16} />
                          </div>
                          <h4 className="text-sm font-bold text-[#F2F0E9]">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#F2F0E9]/70 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Marvedge — Company & Product Showcase */}
            <div className="mt-10 pt-8 border-t border-[#F2F0E9]/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B9F12F]">
                    Marvedge — Company &amp; Product Showcase
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-[#F2F0E9] mt-1">
                    Privacy-First Browser Media &amp; Utility Suite
                  </h4>
                </div>
                <a
                  href="https://marvedge.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B9F12F] text-[#0B3048] text-xs sm:text-sm font-bold hover:bg-[#B9F12F]/90 transition-colors shrink-0 self-start sm:self-auto"
                >
                  <span>Visit Marvedge Website</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <a
                  href="https://marvedge.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg:col-span-7 block rounded-2xl overflow-hidden border border-[#F2F0E9]/15 hover:border-[#B9F12F]/60 transition-colors group"
                >
                  <img
                    src="/assets/marvedge/marvedge-tools.png"
                    alt="Marvedge — Browser-Native Media & Utility Tools"
                    className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    loading="lazy"
                  />
                </a>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm text-[#F2F0E9]/80 leading-relaxed text-justify">
                    Marvedge delivers fast, zero-upload browser utilities powered by WebAssembly and modern Web APIs. Key tools in the suite include:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'MP4 to GIF',
                      'Image Compressor',
                      'QR Code Generator',
                      'Video Compressor',
                      'GIF Compressor',
                      'Image Resizer & Cropper',
                    ].map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-[#1C253D] border border-[#F2F0E9]/12 text-xs font-medium text-[#F2F0E9]/90"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LetterPortal>
      </div>
    </section>
  );
}
