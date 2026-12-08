import { useState, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FirstVisitText } from './FirstVisitReveal';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime('');
      }
    };
    updateTime();
    const timer = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#07080C] text-[#F4F4F2] pt-20 pb-14 border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center space-y-10">
        <div className="section-label text-[#9A9CA3] justify-center">
          <span className="section-label-dot" />
          <span>08 — Contact</span>
          <span className="section-label-line max-w-[120px]" />
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl text-[#FFFFFF] leading-tight">
          <FirstVisitText text="Have an idea?" />{' '}
          <FirstVisitText text="Let's build it calmly." className="italic font-normal text-[#84AFE5]" />
        </h2>

        {/* White Email Pill with Click-to-Copy */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#FFFFFF] text-[#07080C] font-mono text-xs sm:text-sm tracking-wide hover:bg-[#84AFE5] transition-colors shadow-lg"
          >
            <span>{PERSONAL_INFO.email}</span>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>

        {copied && (
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#84AFE5]">
            Email copied to clipboard
          </div>
        )}

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs uppercase tracking-[0.18em] text-[#9A9CA3]">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-300 delay-0"
          >
            GitHub ↗
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-300 delay-75"
          >
            LinkedIn ↗
          </a>
          <a
            href="/documents/Jitendra_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-300 delay-150"
          >
            Resume ↗
          </a>
        </div>

        <p className="footer-signature-reveal font-script text-4xl text-[#F4F4F2]/85 pt-2">
          Jitendra Verma
        </p>

        {/* Bottom Meta Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9CA3]">
          <span>© {new Date().getFullYear()} Jitendra Kumar Verma</span>
          {localTime && <span>Chandigarh • {localTime}</span>}
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#84AFE5] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
