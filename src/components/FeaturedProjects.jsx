import React from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { DETAILED_PROJECTS } from '../data/portfolioData';
import { LetterPortal } from './MotionPrimitives';

export default function FeaturedProjects() {
  return (
    <section id="projects" className="bg-[#0B3048] text-[#F2F0E9] py-24 md:py-32">
      <div className="w-full px-[5%] lg:px-[6%]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="space-y-4">
            <LetterPortal>
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F] font-semibold">
                03 / Selected Work
              </span>
            </LetterPortal>
            <LetterPortal delay={80}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F2F0E9]">
                Featured Projects
              </h2>
            </LetterPortal>
          </div>
          <LetterPortal delay={140}>
            <p className="text-sm text-[#F2F0E9]/70 max-w-md leading-relaxed text-justify">
              Full-stack systems, deterministic developer workspaces, and production APIs built across my engineering journey.
            </p>
          </LetterPortal>
        </div>

        {/* Alternating Large Showcases */}
        <div className="space-y-24 md:space-y-32">
          {DETAILED_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <LetterPortal key={project.id}>
                <article className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Visual Showcase Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="editorial-panel-dark rounded-3xl p-3 group">
                      <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#1C253D]">
                        {project.featuredImage ? (
                          <img
                            src={project.featuredImage}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#F2F0E9]/60 font-mono text-sm">
                            {project.title}
                          </div>
                        )}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full bg-[#0B3048]/85 backdrop-blur-md border border-[#B9F12F]/45 text-xs font-mono text-[#F2F0E9]">
                            {project.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technical Detail Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs font-mono text-[#F2F0E9]/60">
                        <span className="text-[#B9F12F]">0{index + 1}</span>
                        <span>•</span>
                        <span>{project.timeline}</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F0E9]">
                        {project.title}
                      </h3>
                      <p className="text-base font-medium text-[#B9F12F]">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#F2F0E9]/75 leading-relaxed text-justify">
                      {project.overview}
                    </p>

                    {/* Key Highlights */}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {project.highlights.slice(0, 4).map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-[#F2F0E9]/90"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#B9F12F] shrink-0 mt-0.5"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#1C253D] border border-[#F2F0E9]/12 text-xs font-mono text-[#F2F0E9]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-emerald px-5 py-2.5 text-xs inline-flex items-center gap-2"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-obsidian-outline px-5 py-2.5 text-xs inline-flex items-center gap-2"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </LetterPortal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
