import React from 'react';
import {
  Shield,
  KeyRound,
  Lock,
  GitBranch,
  Globe,
  Cpu,
  Layers,
  Code2,
} from 'lucide-react';

/**
 * Renders a recognizable inline SVG brand logo (or clean Lucide icon fallback)
 * for a given technology name.
 */
export function TechLogo({ name, className = 'w-4 h-4' }) {
  const key = (name || '').trim().toLowerCase();

  switch (key) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 4 7.8 4v2.1h4.3v.7H6.1S3 6.4 3 10.9s2.7 4.4 2.7 4.4h1.6v-2.1s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V4.4S17.3 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.1-2 4.1-2v-2.1h-4.3v-.7h6s3.1.4 3.1-4.1-2.7-4.4-2.7-4.4h-1.6v2.1s.1 2.7-2.6 2.7H9.6s-2.5 0-2.5 2.4v3.7S6.7 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5s-.9.5.6.7c1.8.2 2.8.2 4.8-.2 0 0 .5.3 1.3.6-4.6 2-10.4-.1-6.7-1.1zm-.6-2.4s-1 .7.5.9c2 .2 3.6.2 6.3-.3 0 0 .4.4.9.6-5.5 1.6-11.6.1-7.7-1.2z"
            fill="#5382A1"
          />
          <path
            d="M13.2 11.6c1.1 1.3-.3 2.5-.3 2.5s2.8-1.5 1.5-3.3c-1.2-1.7-2.1-2.5 2.9-5.4 0 0-7.9 2-4.1 6.2z"
            fill="#E76F00"
          />
          <path
            d="M18.3 19.3s.7.6-.8 1c-2.8.9-11.6 1.1-14 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-.9-.7-6 1.3-2.6 1.9 9.4 1.5 17.1-.7 15.3-1.8zm-9.8-6.7s-4.2 1-1.5 1.4c1.1.2 3.4.1 5.5-.1 1.7-.1 3.4-.5 3.4-.5s-.6.3-1 .5c-4.2 1.1-12.3.6-10-.5 2-.9 3.6-.8 3.6-.8zm7.4 4c4.3-2.2 2.3-4.4.9-4.1-.3.1-.5.2-.5.2s.1-.2.4-.3c2.9-1 5.1 3-1 4.6 0 0 .1-.1.2-.4z"
            fill="#5382A1"
          />
        </svg>
      );

    case 'c++':
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
            fill="#00599C"
          />
          <path
            d="M12 7.2a4.8 4.8 0 1 0 4.1 7.3l-2.1-1.2a2.4 2.4 0 1 1 0-2.6l2.1-1.2A4.8 4.8 0 0 0 12 7.2z"
            fill="#FFFFFF"
          />
          <path
            d="M16.5 11.3h1v-1h.8v1h1v.8h-1v1h-.8v-1h-1v-.8zm3 0h1v-1h.8v1h1v.8h-1v1h-.8v-1h-1v-.8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M13.2 17.5c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.4-.9.8 0 .6.4.8 1.2 1.2l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.6-.8zm-6.1.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.4h1.9v6.5c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.8-1.7l1.6-1z"
            fill="#000000"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M10.5 11.4H8.2v7.3H6.3v-7.3H4v-1.6h6.5v1.6zm1.4 5.5c.4.6 1.1 1 2 1 .8 0 1.4-.3 1.4-.9 0-.6-.5-.8-1.5-1.2l-.6-.2c-1.4-.5-2.2-1.2-2.2-2.7 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.4 2.7 1.3l-1.4.9c-.3-.5-.7-.7-1.3-.7-.6 0-.9.3-.9.7 0 .5.4.7 1.3 1.1l.6.2c1.6.6 2.5 1.3 2.5 2.8 0 1.6-1.3 2.6-3.2 2.6-1.7 0-2.9-.7-3.4-1.8l1.4-.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#00758F" />
          <path
            d="M4.5 6v4.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6c0 1.66-3.36 3-7.5 3S4.5 7.66 4.5 6z"
            fill="#00758F"
            fillOpacity="0.85"
          />
          <path
            d="M4.5 12.5V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-4.5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z"
            fill="#F29111"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'next.js':
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111827" />
          <path d="M8.5 16.5V7.5l8.8 11.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5v5.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M21 4.5L12.4 20.2a.6.6 0 0 1-1 0L3 4.5a.6.6 0 0 1 .6-.9l8.4 1.5 8.4-1.5a.6.6 0 0 1 .6.9z" fill="#646CFF" />
          <path d="M15.8 3.2L10.3 4.3l-.9 7.6 3-.7-.8 4.2 2.9-.9-1.1 4.6 4.7-9.1-3.1.6.8-7.4z" fill="#FFD62E" />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#EF652A" />
          <path d="M7.5 7.5h9l-.3 2.2H9.8l.2 2.2h6l-.6 5.2L12 18l-3.4-.9-.2-2.4h2.1l.1 1.1 1.4.4 1.4-.4.2-2H7.9l-.4-6.3z" fill="#FFFFFF" />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.6 7.5h8.8l-.3 2.1H9.7l.2 2h6l-.5 5.3L12 18l-3.4-1-.2-2.3h2.1l.1 1.1 1.4.4 1.4-.4.2-2.1H8l-.4-6.2z" fill="#FFFFFF" />
        </svg>
      );

    case 'tailwind css':
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M12.8 5.5L7.5 13h4.2l-.5 5.5L16.5 11h-4.2l.5-5.5z" fill="#FFFFFF" />
        </svg>
      );

    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 3h6m-4.5 0v5.2L5.3 17.5A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.8-2.5L13.5 8.2V3"
            stroke="#0B3048"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 15h9" stroke="#0B3048" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'node.js':
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="#339933" />
          <path d="M12 7.5v9m-3.2-6.5l3.2 2 3.2-2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'express.js':
    case 'expressjs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#1F2937" />
          <path d="M6.5 15.5l3-7 3 7m-5-2h4m3-5l4 7m0-7l-4 7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3.5c-4.4 0-7.5 2.7-7.5 6.8 0 3 1.6 5.3 3.9 6.2.5.2.8.7.8 1.2v1.8c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-1.2c.6.1 1.2.1 1.8 0v1.2c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-1.8c0-.5.3-1 .8-1.2 2.3-.9 3.9-3.2 3.9-6.2 0-4.1-3.1-6.8-7.7-6.8z"
            fill="#336791"
          />
          <circle cx="9.5" cy="9.5" r="1" fill="#FFFFFF" />
          <circle cx="14.5" cy="9.5" r="1" fill="#FFFFFF" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 17c2-5 5-9 9-9 2.5 0 4.5 1.5 5.5 3.5.5 1 .5 2.5 0 3.5l1.5 2-2.5-.5c-1.5.8-3.5.5-5-.5-2-1.2-4.5-1-8.5 1z"
            fill="#00758F"
          />
          <circle cx="15.5" cy="11.5" r="1" fill="#F29111" />
        </svg>
      );

    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="3" fill="#0F80CC" />
          <path d="M8 8h8M8 12h8M8 16h5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'google gemini api':
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"
            fill="#4285F4"
          />
        </svg>
      );

    case 'groq api':
    case 'groq':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#F55036" />
          <path d="M15.5 12a3.5 3.5 0 1 1-1.1-2.5l1.8-1.8A6 6 0 1 0 18 12h-4.5v2h2z" fill="#FFFFFF" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M21.2 11.2l-8.4-8.4a1.2 1.2 0 0 0-1.6 0L9.4 4.6l2.1 2.1a1.4 1.4 0 0 1 1.8 1.8l2 2a1.4 1.4 0 1 1-.9.9l-1.9-1.9v5a1.4 1.4 0 1 1-1.2 0V9.3a1.4 1.4 0 0 1-.8-1.8L8.5 5.5 2.8 11.2a1.2 1.2 0 0 0 0 1.6l8.4 8.4a1.2 1.2 0 0 0 1.6 0l8.4-8.4a1.2 1.2 0 0 0 0-1.6z" fill="#F05032" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
            fill="#181717"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13 7h2.5v2.5H13V7zm-3 0h2.5v2.5H10V7zm-3 0h2.5v2.5H7V7zm3-3h2.5v2.5H10V4zm3 0h2.5v2.5H13V4zm-6 6h2.5v2.5H7V10zm3 0h2.5v2.5H10V10zm3 0h2.5v2.5H13V10zm3 0h2.5v2.5H16V10z"
            fill="#2496ED"
          />
          <path
            d="M21.5 12.8c-.6-.4-1.8-.5-2.7-.2-.2-1.2-1-2.2-1.9-2.8l-.4-.3-.3.4c-.5.7-.7 1.8-.5 2.7-.4.2-1.1.4-1.9.4H2.5c-.2 1.7.3 3.8 1.5 5.3 1.4 1.7 3.6 2.5 6.4 2.5 5.4 0 9.4-2.5 11.2-7.1.7 0 2.1 0 2.8-1.3.1-.1.2-.4.2-.5l-.4-.3-.7.2z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path d="M15.5 8.5l-4.8 4.8 1.8 1.8 4.8-4.8-1.8-1.8zM9 15l1.5-3 1.5 1.5L9 15z" fill="#FFFFFF" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 4L21 20H3L12 4z" fill="#111827" />
        </svg>
      );

    case 'vitest':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 20L3.5 6h17L12 20z" fill="#6E9F18" />
          <path d="M12 16L7 7.5h10L12 16z" fill="#FCC72B" />
        </svg>
      );

    case 'pytest':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="4" height="16" rx="1" fill="#0A9EDC" />
          <rect x="10" y="4" width="4" height="13" rx="1" fill="#FFD43B" />
          <rect x="16" y="4" width="4" height="10" rx="1" fill="#69B342" />
        </svg>
      );

    case 'webassembly':
    case 'wasm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 4h6a3 3 0 0 0 6 0h6v16H3V4z" fill="#654FF0" />
          <path d="M6.5 12l1.2 4.5L9 12l1.3 4.5L11.5 12m3 4.5l1.5-4.5 1.5 4.5m-2.4-1.3h1.8" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'web workers':
    case 'web worker':
      return <Cpu className={`${className} text-[#0284C7]`} aria-hidden="true" />;

    case 'canvas api':
      return <Layers className={`${className} text-[#EA580C]`} aria-hidden="true" />;

    case 'rest apis':
    case 'rest api':
      return <Globe className={`${className} text-[#059669]`} aria-hidden="true" />;

    case 'csp':
      return <Shield className={`${className} text-[#0284C7]`} aria-hidden="true" />;

    case 'jwt':
      return <KeyRound className={`${className} text-[#D97706]`} aria-hidden="true" />;

    case 'aes/fernet':
    case 'fernet':
      return <Lock className={`${className} text-[#7C3AED]`} aria-hidden="true" />;

    case 'ast parsing':
      return <GitBranch className={`${className} text-[#0D9488]`} aria-hidden="true" />;

    default:
      return <Code2 className={`${className} text-[#0B3048]/70`} aria-hidden="true" />;
  }
}

export default TechLogo;
