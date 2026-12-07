import React, { useState } from 'react';
import { X, Copy, Check, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B3048]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#1C253D] border border-[#F2F0E9]/15 p-6 sm:p-8 shadow-2xl text-[#F2F0E9]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close contact modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#0B3048]/70 border border-[#F2F0E9]/12 text-[#F2F0E9]/65 hover:text-[#F2F0E9] hover:border-[#B9F12F] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="space-y-2 mb-6">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B9F12F] font-semibold">
            Direct Contact
          </span>
          <h3 className="text-2xl font-bold text-[#F2F0E9]">
            Let&apos;s build something together
          </h3>
          <p className="text-sm text-[#F2F0E9]/70">
            Open to full-stack engineering roles, internships, and technical collaborations.
          </p>
        </div>

        {/* Email Copy Box */}
        <div className="rounded-2xl bg-[#0B3048] border border-[#F2F0E9]/12 p-4 flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#B9F12F]/15 text-[#B9F12F] flex items-center justify-center shrink-0">
              <Mail size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-mono text-[#F2F0E9]/60">Email</p>
              <p className="text-sm font-medium text-[#F2F0E9] truncate">
                {PERSONAL_INFO.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="px-3.5 py-2 rounded-xl bg-[#1C253D] border border-[#B9F12F]/45 text-xs font-mono text-[#F2F0E9] hover:bg-[#B9F12F] hover:text-[#FFFFFF] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-[#0B3048] border border-[#F2F0E9]/12 hover:border-[#B9F12F]/50 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <GithubIcon className="w-[18px] h-[18px] text-[#B9F12F]" />
              <span className="text-sm font-medium">GitHub</span>
            </div>
            <ArrowUpRight size={15} className="text-[#F2F0E9]/60" />
          </a>

          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-[#0B3048] border border-[#F2F0E9]/12 hover:border-[#B9F12F]/50 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <LinkedinIcon className="w-[18px] h-[18px] text-[#B9F12F]" />
              <span className="text-sm font-medium">LinkedIn</span>
            </div>
            <ArrowUpRight size={15} className="text-[#F2F0E9]/60" />
          </a>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#F2F0E9]/65">
          <MapPin size={14} className="text-[#B9F12F]" />
          <span>{PERSONAL_INFO.location}</span>
        </div>
      </div>
    </div>
  );
}
