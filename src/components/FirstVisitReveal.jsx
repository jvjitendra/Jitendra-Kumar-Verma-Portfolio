import React from 'react';
import { useReducedMotion } from './MotionPrimitives';

const STORAGE_KEY = 'jitendra_first_visit_done';

export function markFirstVisitComplete() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

function isFirstVisit() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export function FirstVisitText({ text = '', className = '', as: Tag = 'span' }) {
  const reduced = useReducedMotion();
  const shouldAnimate = !reduced && isFirstVisit();

  if (!shouldAnimate || !text) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = String(text).split(' ');
  const totalChars = Math.max(String(text).replace(/\s+/g, '').length, 1);
  const maxStaggerMs = 600;
  const stepMs = Math.min(22, maxStaggerMs / totalChars);
  let charCounter = 0;

  return (
    <Tag className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex whitespace-nowrap mr-[0.26em] last:mr-0">
          {word.split('').map((char, cIdx) => {
            const delayMs = Math.round(charCounter * stepMs);
            charCounter += 1;
            return (
              <span
                key={cIdx}
                aria-hidden="true"
                className="inline-block first-visit-char"
                style={{ animationDelay: `${delayMs}ms` }}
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

export default FirstVisitText;
