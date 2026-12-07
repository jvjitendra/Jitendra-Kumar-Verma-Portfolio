import React from 'react';
import { ArrowUpRight, Mail, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';

export default function Footer({ onOpenContact }) {
  return (
    <footer className="bg-[#0B3048] text-[#F2F0E9] border-t border-[#F2F0E9]/10 py-16 md:py-20">
      <div className="w-full px-[5%] lg:px-[6%]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#F2F0E9]/10">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F] font-semibold">
              Available for Opportunities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F0E9]">
              Ready to collaborate on your next engineering challenge.
            </h2>
          </div>

          <MagneticButton
            onClick={onOpenContact}
            className="btn-emerald px-6 py-3.5 text-sm inline-flex items-center gap-2 self-start md:self-auto cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowUpRight size={16} />
          </MagneticButton>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2F0E9]/65">
          <p className="font-mono">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineered with React &amp; Tailwind CSS.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/documents/Jitendra_Resume.pdf"
              download="Jitendra_Kumar_Verma_Resume.pdf"
              className="hover:text-[#B9F12F] transition-colors inline-flex items-center gap-1.5"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#B9F12F] transition-colors inline-flex items-center gap-1.5"
            >
              <GithubIcon className="w-[15px] h-[15px]" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#B9F12F] transition-colors inline-flex items-center gap-1.5"
            >
              <LinkedinIcon className="w-[15px] h-[15px]" />
              <span>LinkedIn</span>
            </a>
            <button
              onClick={onOpenContact}
              className="hover:text-[#B9F12F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mail size={15} />
              <span>Email</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
