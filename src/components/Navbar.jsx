import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Beyond Code', href: '#personal' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B3048]/92 backdrop-blur-xl border-b border-[#F2F0E9]/12 py-3.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="w-full px-[5%] lg:px-[6%] flex items-center justify-between">
        {/* Brand Monogram */}
        <a
          href="#"
          className="group flex items-center gap-3 text-[#F2F0E9] focus:outline-none"
        >
          <span className="w-9 h-9 rounded-lg bg-[#1C253D] border border-[#B9F12F]/45 flex items-center justify-center font-mono text-sm font-bold text-[#B9F12F] group-hover:border-[#B9F12F] group-hover:bg-[#B9F12F]/15 transition-colors">
            JV
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-[#F2F0E9] group-hover:text-[#B9F12F] transition-colors">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[11px] font-mono text-[#F2F0E9]/65">
              Full-Stack Engineer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#1C253D]/70 backdrop-blur-md px-2 py-1.5 rounded-full border border-[#F2F0E9]/12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#F2F0E9]/70 hover:text-[#F2F0E9] hover:bg-[#0B3048]/60 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/documents/Jitendra_Resume.pdf"
            download="Jitendra_Kumar_Verma_Resume.pdf"
            className="btn-obsidian-outline px-3.5 py-2 text-xs tracking-wide inline-flex items-center gap-1.5"
          >
            <Download size={14} className="text-[#B9F12F]" />
            <span>Resume PDF</span>
          </a>
          <MagneticButton
            onClick={onOpenContact}
            className="btn-emerald px-4 py-2 text-xs tracking-wide cursor-pointer"
          >
            Get in Touch
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-[#1C253D] border border-[#F2F0E9]/15 text-[#F2F0E9] hover:border-[#B9F12F]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B3048]/98 backdrop-blur-2xl border-b border-[#F2F0E9]/15 px-6 py-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-medium text-[#F2F0E9] hover:bg-[#1C253D] hover:text-[#B9F12F] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href="/documents/Jitendra_Resume.pdf"
              download="Jitendra_Kumar_Verma_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-obsidian-outline py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <Download size={16} className="text-[#B9F12F]" />
              <span>Resume PDF</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full btn-emerald py-3 text-sm cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
