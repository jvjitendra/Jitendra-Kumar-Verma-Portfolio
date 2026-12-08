import { useEffect, useMemo, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import TechLogo from './TechIcons';
import { FirstVisitText } from './FirstVisitReveal';

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.items || group.skills || []).filter(Boolean);
const CATEGORIES = ['All', ...SKILL_GROUPS.map((group) => group.category)];

const TONES = [
  { bg: '#07080C', text: '#FFFFFF', border: 'transparent' },
  { bg: '#84AFE5', text: '#07080C', border: 'transparent' },
  { bg: '#FFFFFF', text: '#07080C', border: 'rgba(7, 8, 12, 0.2)' },
];

export default function TechnicalSkills() {
  const containerRef = useRef(null);
  const ballRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const displayedSkills = useMemo(() => {
    if (activeCategory === 'All') return ALL_SKILLS;
    const group = SKILL_GROUPS.find((g) => g.category === activeCategory);
    return group ? (group.items || group.skills || []).filter(Boolean) : ALL_SKILLS;
  }, [activeCategory]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    ballRefs.current = ballRefs.current.slice(0, displayedSkills.length);

    let width = container.clientWidth;
    let height = container.clientHeight;
    let isVisible = false;
    let rafId = 0;

    const balls = displayedSkills.map((label, i) => {
      const r = Math.max(36, Math.min(54, 28 + label.length * 1.9));
      const cols = Math.max(3, Math.floor(width / 120));
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        x: 60 + col * ((width - 120) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 16,
        y: 50 + row * 86 + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 0,
        r,
      };
    });

    const pointer = { x: -9999, y: -9999, active: false, dragIdx: -1, lastX: 0, lastY: 0 };

    const getLocalCoords = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerDown = (e) => {
      const pt = getLocalCoords(e.clientX, e.clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.lastX = pt.x;
      pointer.lastY = pt.y;
      pointer.active = true;

      for (let i = balls.length - 1; i >= 0; i -= 1) {
        const b = balls[i];
        const dx = pt.x - b.x;
        const dy = pt.y - b.y;
        if (dx * dx + dy * dy <= b.r * b.r) {
          pointer.dragIdx = i;
          break;
        }
      }
    };

    const onPointerMove = (e) => {
      const pt = getLocalCoords(e.clientX, e.clientY);
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;

      if (pointer.dragIdx !== -1) {
        const b = balls[pointer.dragIdx];
        b.x = pt.x;
        b.y = pt.y;
        b.vx = (pt.x - pointer.lastX) * 0.45;
        b.vy = (pt.y - pointer.lastY) * 0.45;
      }
    };

    const onPointerUp = () => {
      pointer.dragIdx = -1;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.dragIdx = -1;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const step = () => {
      if (isVisible) {
        const gravity = 0.24;
        const damping = 0.992;
        const bounce = 0.72;

        for (let i = 0; i < balls.length; i += 1) {
          const b = balls[i];
          if (i === pointer.dragIdx) continue;

          b.vy += gravity;
          b.vx *= damping;
          b.vy *= damping;

          // Cursor push
          if (pointer.active && pointer.dragIdx === -1) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const minDist = b.r + 56;
            if (distSq < minDist * minDist && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((minDist - dist) / minDist) * 1.15;
              b.vx += (dx / dist) * force;
              b.vy += (dy / dist) * force;
            }
          }

          b.x += b.vx;
          b.y += b.vy;

          if (b.x - b.r < 0) {
            b.x = b.r;
            b.vx *= -bounce;
          } else if (b.x + b.r > width) {
            b.x = width - b.r;
            b.vx *= -bounce;
          }

          if (b.y - b.r < 0) {
            b.y = b.r;
            b.vy *= -bounce;
          } else if (b.y + b.r > height) {
            b.y = height - b.r;
            b.vy *= -bounce;
          }
        }

        // 6 collision iterations
        for (let iter = 0; iter < 6; iter += 1) {
          for (let i = 0; i < balls.length; i += 1) {
            for (let j = i + 1; j < balls.length; j += 1) {
              const a = balls[i];
              const b = balls[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const minDist = a.r + b.r + 4;
              const distSq = dx * dx + dy * dy;
              if (distSq < minDist * minDist && distSq > 0.001) {
                const dist = Math.sqrt(distSq);
                const overlap = (minDist - dist) * 0.5;
                const nx = dx / dist;
                const ny = dy / dist;

                if (i !== pointer.dragIdx) {
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                }
                if (j !== pointer.dragIdx) {
                  b.x += nx * overlap;
                  b.y += ny * overlap;
                }
              }
            }
          }
        }

        for (let i = 0; i < balls.length; i += 1) {
          const el = ballRefs.current[i];
          const b = balls[i];
          if (el) {
            el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [displayedSkills]);

  return (
    <section
      id="skills"
      className="relative bg-[#FFFFFF] text-[#0A0B0F] pt-24 pb-44 overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-10 space-y-10">
        <div className="section-label text-[#0A0B0F]/70">
          <span className="section-label-dot" />
          <span>05 — Skills</span>
          <span className="section-label-line" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-serif text-4xl sm:text-5xl text-[#0A0B0F]">
            <FirstVisitText text="The stack, in your hands" />
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0B0F]/60">
            Drag, throw, or nudge any skill
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 rounded-full font-mono text-xs transition-all border ${
                  isActive
                    ? 'bg-[#07080C] text-[#FFFFFF] border-[#07080C] shadow-sm'
                    : 'bg-[#F4F4F2] text-[#0A0B0F]/75 border-black/10 hover:border-[#84AFE5] hover:text-[#0A0B0F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {reducedMotion ? (
          <div className="flex flex-wrap gap-3 pt-4">
            {displayedSkills.map((skill, idx) => {
              const tone = TONES[idx % TONES.length];
              return (
                <span
                  key={`${activeCategory}-${skill}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs"
                  style={{
                    backgroundColor: tone.bg,
                    color: tone.text,
                    border: `1px solid ${tone.border}`,
                  }}
                >
                  <TechLogo name={skill} className="w-3.5 h-3.5 shrink-0" />
                  <span>{skill}</span>
                </span>
              );
            })}
          </div>
        ) : (
          <div
            ref={containerRef}
            className="relative w-full h-[520px] sm:h-[560px] rounded-3xl border border-black/10 bg-[#F4F4F2]/60 overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
          >
            {displayedSkills.map((skill, idx) => {
              const tone = TONES[idx % TONES.length];
              const size = Math.max(72, Math.min(108, (28 + skill.length * 1.9) * 2));
              return (
                <div
                  key={`${activeCategory}-${skill}`}
                  ref={(el) => {
                    ballRefs.current[idx] = el;
                  }}
                  className="absolute top-0 left-0 rounded-full flex flex-col items-center justify-center gap-1 text-center px-2 font-mono text-[11px] font-medium leading-tight shadow-sm will-change-transform"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    backgroundColor: tone.bg,
                    color: tone.text,
                    border: `1px solid ${tone.border}`,
                  }}
                >
                  <TechLogo name={skill} className="w-3.5 h-3.5 shrink-0" />
                  <span>{skill}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
