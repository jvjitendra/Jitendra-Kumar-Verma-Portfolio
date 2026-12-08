import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FirstVisitText, markFirstVisitComplete } from './FirstVisitReveal';

const CYLINDER_SCREENS = [
  '/assets/projects/devpilot.png',
  '/assets/projects/vaani.png',
  '/assets/projects/taskflow.png',
  '/assets/projects/flipkart_analytics.jpg',
  '/assets/projects/id_verification_cover.svg',
  '/assets/projects/user_mgmt_api.jpg',
  '/assets/marvedge/marvedge-tools.png',
];

export default function Hero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = canvasRef.current;
    const section = sectionRef.current;
    if (!container || !section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.2, 8.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.x = 0.08;
    scene.add(group);

    const textureLoader = new THREE.TextureLoader();
    const radius = 4.35;
    const arcWidth = 2.35;
    const screenHeight = 1.48;
    const arcAngle = arcWidth / radius;
    const meshes = [];
    const textures = [];

    CYLINDER_SCREENS.forEach((src, index) => {
      const angle = (index / CYLINDER_SCREENS.length) * Math.PI * 2;
      const geometry = new THREE.CylinderGeometry(
        radius,
        radius,
        screenHeight,
        24,
        1,
        true,
        -arcAngle / 2,
        arcAngle
      );

      const texture = textureLoader.load(src);
      texture.colorSpace = THREE.SRGBColorSpace;
      textures.push(texture);

      const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.56,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.y = angle;
      group.add(mesh);
      meshes.push(mesh);
    });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    let targetMouseX = 0;
    let targetMouseY = 0;
    const handlePointerMove = (e) => {
      if (prefersReducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    let rafId = 0;
    const renderFrame = () => {
      if (isVisible && !prefersReducedMotion) {
        group.rotation.y += 0.0022;
        camera.position.x += (targetMouseX * 0.38 - camera.position.x) * 0.05;
        camera.position.y += (0.2 - targetMouseY * 0.22 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      observer.disconnect();
      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-[#07080C] text-[#F4F4F2] overflow-hidden flex items-center pt-24 pb-36"
    >
      {/* Three.js Rotating Cylinder */}
      <div
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        aria-hidden="true"
      />

      {/* Ambient Blazer-Blue Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(132, 175, 229, 0.14) 0%, rgba(7, 8, 12, 0.72) 55%, #07080C 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="section-label text-[#9A9CA3]">
            <span className="section-label-dot" />
            <span>01 — Introduction</span>
            <span className="section-label-line" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#84AFE5]">
            Hi, I&apos;m Jitendra
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.02] tracking-tight text-[#FFFFFF]">
            <FirstVisitText text="Full-Stack Developer &" />
            <br />
            <FirstVisitText text="Software Engineer" className="italic font-normal text-[#84AFE5]" />
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-[#9A9CA3] max-w-xl">
            I&apos;m Jitendra Kumar Verma, a Computer Science &amp; Engineering graduate from Chandigarh University and a Full-Stack Developer Intern at Marvedge. I build modern web applications, scalable backend APIs, browser-native media processing tools and AI-powered workflows. My work focuses on clean architecture, reliable engineering, performance, testing and practical problem-solving.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FFFFFF] text-[#07080C] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#84AFE5] hover:text-[#07080C] transition-colors"
            >
              <span>See my work</span>
              <span aria-hidden="true">↓</span>
            </a>
            <p className="font-script text-4xl text-[#F4F4F2]/90 leading-none">
              Jitendra Kumar Verma
            </p>
          </div>
        </div>

        {/* Right Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-64 sm:w-80 lg:w-[380px] aspect-[4/5]">
            <div
              className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl bg-[#84AFE5]/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative w-full h-full rounded-t-full rounded-b-3xl overflow-hidden border border-white/15 bg-[#11141B] shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
              <img
                src="/assets/dp_picture.jpeg"
                alt="Jitendra Kumar Verma"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#07080C]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
