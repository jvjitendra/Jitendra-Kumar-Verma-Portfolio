import { useEffect } from 'react';

const DURATION_MS = 25000;

const EXCLUDED_SELECTOR =
  'svg, canvas, script, style, noscript, textarea, input, select, option, [data-no-char-roll], .sr-only';

const sequenceCache = new Map();

function getCharSequence(target) {
  const cached = sequenceCache.get(target);
  if (cached) return cached;

  const code = target.charCodeAt(0);
  let seq;

  if (code >= 65 && code <= 90) {
    const span = code - 65;
    seq =
      span <= 3
        ? ['•', 'A', target]
        : ['•', 'A', String.fromCharCode(65 + Math.round(span * 0.5)), target];
  } else if (code >= 97 && code <= 122) {
    const span = code - 97;
    seq = ['•', 'A', String.fromCharCode(97 + Math.round(span * 0.45)), target];
  } else if (code >= 48 && code <= 57) {
    seq = ['•', 'A', '0', target];
  } else {
    seq = ['•', 'A', target];
  }

  sequenceCache.set(target, seq);
  return seq;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function UniversalCharIntro() {
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return undefined;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return undefined;
      }
    } catch {
      return undefined;
    }

    const entries = [];
    let rafId = null;

    const restoreAll = () => {
      for (let i = 0; i < entries.length; i++) {
        const { node, original } = entries[i];
        if (node.isConnected && node.nodeValue !== original) {
          node.nodeValue = original;
        }
      }
    };

    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !/\S/.test(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (parent.closest(EXCLUDED_SELECTOR)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let totalChars = 0;
      let current;
      while ((current = walker.nextNode())) {
        const original = current.nodeValue;
        const charIndices = new Int32Array(original.length);
        const sequences = new Array(original.length);
        let firstNonSpaceIdx = -1;

        for (let j = 0; j < original.length; j++) {
          const ch = original[j];
          if (/\s/.test(ch)) {
            charIndices[j] = -1;
            sequences[j] = null;
          } else {
            if (firstNonSpaceIdx === -1) firstNonSpaceIdx = j;
            charIndices[j] = totalChars++;
            sequences[j] = getCharSequence(ch);
          }
        }

        if (firstNonSpaceIdx !== -1) {
          entries.push({
            node: current,
            original,
            charIndices,
            sequences,
            firstNonSpaceIdx,
            lastRendered: original,
            done: false,
          });
        }
      }

      if (entries.length === 0 || totalChars === 0) {
        return undefined;
      }

      // Dynamic per-character window so all text finishes smoothly at 7.000s
      const charWindow = Math.min(0.08, Math.max(0.012, 4.5 / totalChars));
      const travelSpan = 1 - charWindow;
      const startTime = performance.now();

      const tick = (now) => {
        try {
          const elapsed = now - startTime;
          const globalT = Math.min(1, Math.max(0, elapsed / DURATION_MS));

          if (globalT >= 1) {
            restoreAll();
            return;
          }

          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.done || !entry.node.isConnected) continue;

            const { node, original, charIndices, sequences, firstNonSpaceIdx } = entry;
            let out = '';
            let allDone = true;

            for (let j = 0; j < original.length; j++) {
              const idx = charIndices[j];
              if (idx === -1) {
                out += original[j];
                continue;
              }

              const startT = (idx / totalChars) * travelSpan;
              const localT = (globalT - startT) / charWindow;

              if (localT <= 0) {
                allDone = false;
                // Show tiny dot at the starting position of an upcoming text block,
                // while reserving space for remaining characters
                out += j === firstNonSpaceIdx ? '•' : '\u00A0';
              } else if (localT >= 1) {
                out += original[j];
              } else {
                allDone = false;
                const seq = sequences[j];
                const eased = easeOutCubic(localT);
                const seqIdx = Math.min(seq.length - 1, Math.floor(eased * seq.length));
                out += seq[seqIdx];
              }
            }

            if (entry.lastRendered !== out) {
              entry.lastRendered = out;
              node.nodeValue = out;
            }
            if (allDone) {
              entry.done = true;
            }
          }

          rafId = window.requestAnimationFrame(tick);
        } catch {
          restoreAll();
        }
      };

      tick(startTime);

      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        restoreAll();
      };
    } catch {
      restoreAll();
      return undefined;
    }
  }, []);

  return null;
}
