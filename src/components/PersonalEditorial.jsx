import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { TRAVEL_GALLERY_ALL, PERSONAL_INFO } from '../data/portfolioData';

export default function PersonalEditorial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = TRAVEL_GALLERY_ALL[activeIndex] || TRAVEL_GALLERY_ALL[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TRAVEL_GALLERY_ALL.length) % TRAVEL_GALLERY_ALL.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TRAVEL_GALLERY_ALL.length);
  };

  return (
    <section
      id="beyond-code"
      className="py-24 relative bg-[#07080C] text-[#F1F5F9] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Label */}
        <div className="section-label text-[#84AFE5] mb-8">
          <span className="w-1 h-1 rounded-full bg-[#84AFE5]" />
          <span>08 — Beyond The Code</span>
          <span className="section-label-line" />
        </div>

        {/* Section Header with English Story & Instagram Hook */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-3 flex-1 max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl text-white tracking-tight leading-tight">
              Mountain Roads &amp; Clear Horizons
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              When I&apos;m away from the terminal, motorcycle journeys across mountain passes, high ridges, and open highways keep my mind sharp, patient, and reset.
            </p>
          </div>

          {/* Instagram Callout Pill */}
          <div>
            <a
              href={PERSONAL_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#11141B] hover:bg-[#161B24] border border-white/[0.1] hover:border-[#84AFE5]/50 transition-all duration-300 group shadow-lg hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(132,175,229,0.14)]"
            >
              <InstagramIcon className="w-5 h-5 text-[#84AFE5]" />
              <div className="text-left">
                <span className="block text-xs font-semibold text-white group-hover:text-[#84AFE5] transition-colors">
                  You can find me on Instagram
                </span>
                <span className="block text-[11px] font-mono text-slate-400">
                  when I&apos;m not writing code ▹
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Cinematic SL.DEVSPACE Spotlight */}
        <div className="rounded-3xl overflow-hidden bg-[#11141B] border border-white/[0.08] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Large Featured Spotlight Photo (Uncropped + Ambient Blazer-Blue) */}
            <div className="lg:col-span-7 relative h-[340px] sm:h-[440px] lg:h-[500px] bg-[#0A0F1A] overflow-hidden flex items-center justify-center">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(132, 175, 229, 0.22), rgba(7, 8, 12, 0.92) 72%)',
                }}
                aria-hidden="true"
              />
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="relative z-10 w-full h-full object-contain p-3 sm:p-5 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080C]/80 via-transparent to-transparent pointer-events-none" />

              {/* Frame Counter */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#07080C]/80 backdrop-blur-md border border-white/10 font-mono text-[11px] text-[#84AFE5]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(TRAVEL_GALLERY_ALL.length).padStart(2, '0')}
              </div>

              {/* Prev / Next Arrows */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="p-2.5 rounded-full bg-[#07080C]/85 hover:bg-[#84AFE5] text-white hover:text-[#07080C] border border-white/15 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="p-2.5 rounded-full bg-[#07080C]/85 hover:bg-[#84AFE5] text-white hover:text-[#07080C] border border-white/15 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Spotlight Details Panel */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/[0.08]">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#07080C] border border-white/[0.08] text-xs font-mono text-[#84AFE5]">
                  <MapPin className="w-3.5 h-3.5 text-[#84AFE5] shrink-0" />
                  <span>{activeItem.tag}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                  {activeItem.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#84AFE5] animate-pulse" />
                  <span>My Field Log • Beyond Code</span>
                </div>
                <a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#84AFE5] hover:text-white font-semibold transition-colors group"
                  aria-label="Instagram profile @jv_jitendra"
                >
                  <InstagramIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span>@jv_jitendra</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal 9-Photo Filmstrip Thumbnail Strip */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {TRAVEL_GALLERY_ALL.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative shrink-0 w-28 sm:w-32 h-20 rounded-xl overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? 'border-[#84AFE5] ring-2 ring-[#84AFE5]/40 scale-[1.02]'
                    : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                }`}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <span className="absolute bottom-1 right-1.5 px-1.5 py-0.5 rounded bg-[#07080C]/80 font-mono text-[10px] text-white">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
