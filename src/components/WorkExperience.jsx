import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { WORK_EXPERIENCE, DETAILED_PROJECTS } from '../data/portfolioData';
import { AnimatedCounter } from './MotionPrimitives';
import { FirstVisitText } from './FirstVisitReveal';

const SCREENING_REEL = [
  {
    id: 'marvedge',
    title: 'Marvedge Tools & Browser Media',
    subtitle: 'Full-Stack Developer Intern • Nov 2026 – Present',
    image: '/assets/marvedge/marvedge-tools.png',
    caption: 'Client-side WebAssembly media tools, PDF/image pipelines, and high-throughput web utilities.',
  },
  ...DETAILED_PROJECTS.slice(0, 5).map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: `${p.badge} • ${p.timeline}`,
    image: p.featuredImage,
    caption: p.tagline,
  })),
];

export default function WorkExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = SCREENING_REEL[activeIndex];
  const marvedge = WORK_EXPERIENCE?.[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SCREENING_REEL.length) % SCREENING_REEL.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SCREENING_REEL.length);
  };

  return (
    <section
      id="work"
      className="relative bg-[#07080C] text-[#F4F4F2] pt-24 pb-44 overflow-hidden"
    >
      {/* Soft #84AFE5 Studio Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full pointer-events-none blur-[130px] opacity-20"
        style={{ background: '#84AFE5' }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 space-y-14">
        <div className="section-label text-[#9A9CA3]">
          <span className="section-label-dot" />
          <span>03 — Work / The Studio</span>
          <span className="section-label-line" />
        </div>

        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
              Now screening
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
              <FirstVisitText
                text={activeIndex === 0 ? 'Marvedge — Full-Stack Developer Intern' : current.title}
              />
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#9A9CA3]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SCREENING_REEL.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-white/15 bg-[#11141B] hover:border-[#84AFE5] text-[#F4F4F2] transition-colors"
              aria-label="Previous screening item"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-2.5 rounded-full border border-white/15 bg-[#11141B] hover:border-[#84AFE5] text-[#F4F4F2] transition-colors"
              aria-label="Next screening item"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Curved 3D Reel */}
        <div className="relative" style={{ perspective: '1400px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Main 3D Screen */}
            <div className="lg:col-span-8">
              <div
                className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#11141B] shadow-[0_40px_100px_rgba(0,0,0,0.85)] transition-transform duration-500"
                style={{ transform: 'rotateY(-6deg)' }}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0B0F]">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 bg-[#11141B]/95">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5]">
                      {current.subtitle}
                    </div>
                    <h3 className="font-serif text-2xl text-[#FFFFFF] mt-1">{current.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] text-[#07080C] font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-[#84AFE5] transition-colors shrink-0"
                  >
                    <span>Watch full screen</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>

              {/* Reflective Floor */}
              <div
                className="h-10 mx-6 rounded-b-full opacity-25 blur-xl pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(132,175,229,0.5), transparent)',
                }}
                aria-hidden="true"
              />
            </div>

            {/* Dynamic Active Screening Card */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-white/10 bg-[#11141B] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5]">
                    {activeIndex === 0 ? (marvedge?.duration || 'Nov 2026 – Present') : current.subtitle}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#84AFE5]/15 text-[#84AFE5] font-mono text-[10px] uppercase tracking-[0.14em]">
                    {activeIndex === 0 ? 'Internship' : 'Project'}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#FFFFFF]">
                    {activeIndex === 0 ? (marvedge?.position || 'Full-Stack Developer Intern') : current.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-sm text-[#9A9CA3]">
                      {activeIndex === 0
                        ? `${marvedge?.company || 'Marvedge'} • ${marvedge?.location || 'Remote / India'}`
                        : `Selected Work • 0${activeIndex + 1} / 0${SCREENING_REEL.length}`}
                    </p>
                    {activeIndex === 0 && (
                      <a
                        href="https://marvedge.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#84AFE5] hover:underline"
                      >
                        <span>marvedge.com</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
                {activeIndex === 0 && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                    <div className="rounded-xl bg-[#0A0B0F] border border-white/10 px-3 py-2 text-center">
                      <div className="font-serif text-lg text-[#FFFFFF]">
                        <AnimatedCounter value={450.4} decimals={1} suffix=" KB" />
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#9A9CA3]">Input</div>
                    </div>
                    <div className="rounded-xl bg-[#0A0B0F] border border-white/10 px-3 py-2 text-center">
                      <div className="font-serif text-lg text-[#FFFFFF]">
                        <AnimatedCounter value={61.2} decimals={1} suffix=" KB" />
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#9A9CA3]">Output</div>
                    </div>
                    <div className="rounded-xl bg-[#0A0B0F] border border-white/10 px-3 py-2 text-center">
                      <div className="font-serif text-lg text-[#84AFE5]">
                        <AnimatedCounter value={86} decimals={0} suffix="%" />
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#9A9CA3]">Reduced</div>
                    </div>
                  </div>
                )}
                <p className="text-sm leading-relaxed text-[#9A9CA3]">
                  {current.caption}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {['React', 'Next.js', 'WebAssembly', 'Browser Media', 'Node.js'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-white/10 bg-[#07080C] font-mono text-[10px] text-[#F4F4F2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reel Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {SCREENING_REEL.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      idx === activeIndex
                        ? 'bg-[#84AFE5] text-[#07080C]'
                        : 'bg-[#11141B] text-[#9A9CA3] border border-white/10 hover:text-[#F4F4F2]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Marvedge Contributions Breakdown */}
        {marvedge?.workAreas?.length > 0 && (
          <div className="pt-8 border-t border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
                  Experience — Marvedge ({marvedge.startDate} – {marvedge.endDate})
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] mt-1">
                  Individual &amp; Shared Engineering Contributions
                </h3>
              </div>
              <a
                href="https://marvedge.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-[#11141B] font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F4F2] hover:border-[#84AFE5] hover:text-[#84AFE5] transition-colors self-start"
              >
                <span>Visit marvedge.com</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {marvedge.workAreas.map((area) => (
                <div
                  key={area.id}
                  className="rounded-2xl border border-white/10 bg-[#11141B] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-xl text-[#FFFFFF]">{area.title}</h4>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-[0.14em] shrink-0 ${
                        area.ownership === 'Individual Contribution'
                          ? 'bg-[#84AFE5]/15 text-[#84AFE5]'
                          : 'bg-white/10 text-[#9A9CA3]'
                      }`}
                    >
                      {area.ownership === 'Individual Contribution' ? 'Individual' : 'Shared'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#9A9CA3]">
                    {area.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full border border-white/10 bg-[#07080C] font-mono text-[10px] text-[#F4F4F2]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07080C]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="relative max-w-5xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#11141B]">
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#07080C]/80 text-[#F4F4F2] border border-white/15 hover:border-[#84AFE5]"
              aria-label="Close full screen preview"
            >
              <X size={18} />
            </button>
            <img
              src={current.image}
              alt={current.title}
              className="w-full max-h-[78vh] object-contain bg-[#07080C]"
            />
            <div className="p-5 border-t border-white/10 flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84AFE5]">
                  {current.subtitle}
                </div>
                <div className="font-serif text-xl text-[#FFFFFF]">{current.title}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
