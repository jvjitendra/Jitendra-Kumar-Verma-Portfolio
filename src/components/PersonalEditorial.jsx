import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { TRAVEL_GALLERY_ALL, PERSONAL_INFO } from '../data/portfolioData';

export default function PersonalEditorial() {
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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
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

        {/* Gallery Grid - All 9 genuine photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TRAVEL_GALLERY_ALL.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-[#11141B] border border-white/[0.08] hover:border-[#84AFE5]/50 transition-all duration-300 flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(132,175,229,0.12)]"
            >
              {/* Photo Frame - Clean object-cover framing */}
              <div className="relative w-full h-[300px] sm:h-[320px] bg-[#07080C] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Caption Footer */}
              <div className="p-5 border-t border-white/[0.08] flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#07080C] border border-white/[0.08] text-xs font-mono text-[#84AFE5] mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#84AFE5] shrink-0" />
                    <span className="truncate">{item.tag}</span>
                  </div>

                  <h4 className="font-serif text-xl text-white group-hover:text-[#84AFE5] transition-colors tracking-tight line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed min-h-[44px] line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                {/* Card Footer with Verified Instagram Feed Link */}
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono text-slate-400 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84AFE5] animate-pulse" />
                    <span>Imported via Instagram</span>
                  </div>
                  <a
                    href={PERSONAL_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#84AFE5] hover:text-white font-semibold transition-colors group/link"
                    aria-label="Instagram profile @jv_jitendra"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 group-hover/link:scale-110 transition-transform" />
                    <span>@jv_jitendra</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Banner */}
        <div className="mt-14 p-6 sm:p-7 rounded-2xl bg-[#11141B] border border-white/[0.08] flex flex-col lg:flex-row items-center justify-between gap-6 text-xs font-mono w-full">
          <div className="flex items-start sm:items-center gap-3.5 flex-1 w-full">
            <span className="w-2.5 h-2.5 rounded-full bg-[#84AFE5] animate-pulse shrink-0 mt-1 sm:mt-0" />
            <p className="leading-relaxed text-slate-200 text-sm sm:text-base font-sans w-full">
              &ldquo;Solo motorcycle rides across twisting mountain roads build patience, instinctive reflexes, and a clear mind — essential traits for architecting complex software systems.&rdquo;
            </p>
          </div>
          <a
            href={PERSONAL_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#07080C] hover:bg-[#84AFE5]/10 border border-white/[0.1] hover:border-[#84AFE5]/50 text-slate-200 hover:text-[#84AFE5] font-semibold transition-all whitespace-nowrap shrink-0 group text-xs sm:text-sm"
            aria-label="Instagram handle @jv_jitendra"
          >
            <InstagramIcon className="w-4 h-4 text-[#84AFE5] group-hover:scale-110 transition-transform" />
            <span>@jv_jitendra</span>
            <ArrowUpRight className="w-4 h-4 text-[#84AFE5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
