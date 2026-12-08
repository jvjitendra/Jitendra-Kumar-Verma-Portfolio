import { useEffect, useState } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import { DETAILED_PROJECTS } from '../data/portfolioData';
import { FirstVisitText } from './FirstVisitReveal';

export default function FeaturedProjects() {
  const coreProjects = DETAILED_PROJECTS;
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const handleSelectProject = (e) => {
      const title = e.detail?.title;
      if (!title) return;
      const idx = coreProjects.findIndex((p) => p.title === title);
      if (idx !== -1) {
        setActiveIdx(idx);
      }
    };
    window.addEventListener('select-core-project', handleSelectProject);
    return () => window.removeEventListener('select-core-project', handleSelectProject);
  }, [coreProjects]);

  const project = coreProjects[activeIdx] || coreProjects[0];

  const displayUrl = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.id}.jitendraverma.dev`;

  return (
    <section
      id="projects"
      className="relative bg-[#11141B] text-[#F4F4F2] pt-24 pb-44 overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="section-label text-[#9A9CA3]">
          <span className="section-label-dot" />
          <span>04 — Core Projects</span>
          <span className="section-label-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 3 Beats */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
                {project.badge} • {project.timeline}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
                <FirstVisitText text={project.title} />
              </h2>
            </div>

            <div className="space-y-6 border-l border-white/15 pl-6">
              <div className="space-y-1.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
                  01. The problem
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#9A9CA3]">
                  {project.problem}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
                  02. What I built
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#F4F4F2]">
                  {project.overview}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#84AFE5]">
                  03. The result &amp; features
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#9A9CA3]">
                  {project.architecture}
                </p>
                {project.highlights?.length > 0 && (
                  <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-[#F4F4F2]/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#84AFE5] mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Tech Stack */}
            {project.stack?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-white/10 bg-[#07080C] font-mono text-[11px] text-[#F4F4F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFFFF] text-[#07080C] font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-[#84AFE5] transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-[#F4F4F2] font-mono text-[11px] uppercase tracking-[0.16em] hover:border-[#84AFE5] hover:text-[#84AFE5] transition-colors"
                >
                  <Code2 size={14} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: White Browser Window Mockup */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] text-[#0A0B0F] shadow-[0_30px_90px_rgba(0,0,0,0.65)] border border-white/20">
              {/* Browser Chrome */}
              <div className="px-4 py-3 bg-[#F4F4F2] border-b border-black/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-full bg-white border border-black/10 text-center font-mono text-[10px] text-[#0A0B0F]/70 truncate">
                  {displayUrl}
                </div>
                <div className="w-10 shrink-0" />
              </div>

              {/* Screenshot */}
              <div className="aspect-[16/10] bg-[#07080C] overflow-hidden">
                <img
                  src={project.featuredImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clickable Bottom Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          {coreProjects.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] transition-all ${
                idx === activeIdx
                  ? 'bg-[#84AFE5] text-[#07080C] font-bold'
                  : 'bg-[#07080C] text-[#9A9CA3] border border-white/10 hover:text-[#FFFFFF]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {item.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
