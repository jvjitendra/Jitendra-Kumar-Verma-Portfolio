import React, { useEffect, useRef, useState } from 'react';

/**
 * Hook to detect user's prefers-reduced-motion setting.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Kinetic letter/word reveal for Hero typography.
 */
export function KineticText({ text, className = '', delay = 0, as: Tag = 'span' }) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');

  return (
    <Tag className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex overflow-hidden mr-[0.28em] last:mr-0">
          {word.split('').map((char, cIdx) => {
            const totalIdx = wIdx * 6 + cIdx;
            return (
              <span
                key={cIdx}
                aria-hidden="true"
                className="inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
                  opacity: mounted ? 1 : 0,
                  transitionDelay: `${delay + totalIdx * 24}ms`,
                }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Letter portal / text-masking reveal triggered on scroll.
 */
export function LetterPortal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className="transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        style={{
          transform: visible || reduced ? 'translate3d(0, 0, 0)' : 'translate3d(0, 100%, 0)',
          opacity: visible || reduced ? 1 : 0,
          transitionDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Staggered scroll-triggered reveal container.
 */
export function RevealOnScroll({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      style={{
        transform: visible || reduced ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        opacity: visible || reduced ? 1 : 0,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Magnetic CTA button wrapper that subtly pulls toward cursor on hover.
 */
export function MagneticButton({ children, className = '', strength = 0.28, ...props }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Controlled parallax depth layer.
 */
export function ParallaxLayer({ children, speed = 0.08, className = '' }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [y, setY] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let raf = null;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
          setY(Math.max(-36, Math.min(36, centerOffset * speed)));
        }
        raf = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, speed]);

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{ transform: reduced ? 'none' : `translate3d(0, ${y}px, 0)` }}
    >
      {children}
    </div>
  );
}

/**
 * Lightweight GPU-friendly particle scatter canvas around hero typography.
 */
export function ParticleField({ className = '' }) {
  const reduced = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: -9999, y: -9999 };
    const count = Math.min(48, Math.floor((width * height) / 18000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', onResize);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110 && dist > 0) {
          const force = (110 - dist) / 110;
          p.vx += (dx / dist) * force * 0.35;
          p.vy += (dy / dist) * force * 0.35;
        }

        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx + (Math.random() - 0.5) * 0.05;
        p.y += p.vy + (Math.random() - 0.5) * 0.05;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 195, 120, ${p.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-auto absolute inset-0 w-full h-full ${className}`}
    />
  );
}

/**
 * Scroll-triggered numeric counter that replays from 0 to target value
 * each time the element enters the viewport.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  duration = 1200,
  prefix = '',
  suffix = '',
  padZero = false,
  className = '',
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const startValue = 0;
  const [displayValue, setDisplayValue] = useState(() => (reduced ? value : startValue));

  useEffect(() => {
    if (reduced) {
      setDisplayValue(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let frameId = null;

    const startAnimation = () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(startValue + (value - startValue) * eased);

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
          frameId = null;
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
        } else {
          if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
          }
          setDisplayValue(startValue);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [value, duration, reduced]);

  const rawFormatted = Number(displayValue).toFixed(decimals);
  const formatted =
    padZero && Number(displayValue) < 10
      ? rawFormatted.padStart(decimals > 0 ? decimals + 3 : 2, '0')
      : rawFormatted;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
