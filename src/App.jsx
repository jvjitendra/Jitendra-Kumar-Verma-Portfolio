import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WorkExperience from './components/WorkExperience';
import FeaturedProjects from './components/FeaturedProjects';
import TechnicalSkills from './components/TechnicalSkills';
import Journey from './components/Journey';
import Recognition from './components/Recognition';
import PersonalEditorial from './components/PersonalEditorial';
import Footer from './components/Footer';
import AssistantBot from './components/AssistantBot';

gsap.registerPlugin(ScrollTrigger);

function CurvedTransition({ topColor, bottomColor }) {
  return (
    <div
      className="relative w-full h-[26vh] -mt-[26vh] pointer-events-none select-none overflow-hidden z-20"
      style={{ backgroundColor: topColor === 'transparent' ? 'transparent' : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,240 Q720,0 1440,240 L1440,240 L0,240 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function App() {
  const progressRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressRef.current.style.width = `${pct}%`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const handleMouseMove = (e) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
      cursorRef.current.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      if (!cursorRef.current) return;
      cursorRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07080C] text-[#F4F4F2] selection:bg-[#84AFE5]/25 selection:text-[#84AFE5]">
      {/* Scroll progress bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 z-50 h-[2px] w-0 bg-[#84AFE5] pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle fine film grain overlay */}
      <div
        className="film-grain pointer-events-none fixed inset-0 z-40 opacity-[0.02]"
        aria-hidden="true"
      />

      {/* Lightweight custom desktop cursor */}
      <div
        ref={cursorRef}
        className="hidden lg:block pointer-events-none fixed top-0 left-0 z-50 w-5 h-5 rounded-full border border-[#84AFE5]/60 opacity-0 transition-opacity duration-200"
        aria-hidden="true"
      />

      <Navbar />

      <main>
        {/* 01. HERO (#07080C) */}
        <Hero />

        {/* Transition: Hero (#07080C) -> Why Me / About (#84AFE5) */}
        <CurvedTransition bottomColor="#84AFE5" />

        {/* 02. WHY ME / THE DOOR + ABOUT (#84AFE5 -> #07080C) */}
        <About />

        {/* 03. WORK / THE STUDIO (#07080C) */}
        <WorkExperience />

        {/* Transition: Work (#07080C) -> Core Projects (#11141B) */}
        <CurvedTransition bottomColor="#11141B" />

        {/* 04. CORE PROJECTS (#11141B) */}
        <FeaturedProjects />

        {/* Transition: Core Projects (#11141B) -> Skills (#FFFFFF) */}
        <CurvedTransition bottomColor="#FFFFFF" />

        {/* 05. SKILLS (#FFFFFF) */}
        <TechnicalSkills />

        {/* Transition: Skills (#FFFFFF) -> Journey (#84AFE5) */}
        <CurvedTransition bottomColor="#84AFE5" />

        {/* 06. JOURNEY (#84AFE5) */}
        <Journey />

        {/* Transition: Journey (#84AFE5) -> Recognition (#07080C) */}
        <CurvedTransition bottomColor="#07080C" />

        {/* 07. RECOGNITION (#07080C) */}
        <Recognition />

        {/* Protected Instagram / Personal Editorial */}
        <PersonalEditorial />
      </main>

      {/* 08. CONTACT (#07080C) */}
      <Footer />

      {/* Preserved AI Assistant */}
      <AssistantBot />
    </div>
  );
}

export default App;
