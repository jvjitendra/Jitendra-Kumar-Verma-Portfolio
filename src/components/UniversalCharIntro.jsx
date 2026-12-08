import { useEffect } from 'react';

const DURATION_MS = 2500;

const EXCLUDED_SELECTOR =
  'svg, canvas, script, style, noscript, textarea, input, select, option, [data-no-char-roll], .sr-only';

function buildCharSequence(target) {
  if (target === 'A') return ['A'];
  const code = target.charCodeAt(0);

  // Uppercase A-Z
  if (code >= 65 && code <= 90) {
    const seq = [];
    for (let c = 65; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  // Lowercase a-z: A -> ... -> Z -> a -> ... -> target
  if (code >= 97 && code <= 122) {
    const seq = ['A', 'F', 'L', 'R', 'Z'];
    for (let c = 97; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  // Digits 0-9: A -> ... -> 0 -> ... -> target
  if (code >= 48 && code <= 57) {
    const seq = ['A', 'M', 'Z'];
    for (let c = 48; c <= code; c++) seq.push(String.fromCharCode(c));
    return seq;
  }

  // Punctuation / symbols / other: A -> deterministic ramp -> target
  return ['A', 'K', 'Z', '#', '&', '*', target];
}

function getRolledChar(target, progress) {
  if (progress <= 0) return 'A';
  if (progress >= 1) return target;
  const seq = buildCharSequence(target);
  const idx = Math.min(seq.length - 1, Math.floor(progress * seq.length));
  return seq[idx];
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

      let current;
      while ((current = walker.nextNode())) {
        entries.push({
          node: current,
          original: current.nodeValue,
        });
      }

      if (entries.length === 0) {
        return undefined;
      }

      const startTime = performance.now();

      const tick = (now) => {
        try {
          const elapsed = now - startTime;
          const progress = Math.min(1, Math.max(0, elapsed / DURATION_MS));

          if (progress >= 1) {
            restoreAll();
            return;
          }

          for (let i = 0; i < entries.length; i++) {
            const { node, original } = entries[i];
            if (!node.isConnected) continue;

            let out = '';
            for (let j = 0; j < original.length; j++) {
              const ch = original[j];
              if (/\s/.test(ch)) {
                out += ch;
              } else {
                out += getRolledChar(ch, progress);
              }
            }
            if (node.nodeValue !== out) {
              node.nodeValue = out;
            }
          }

          rafId = window.requestAnimationFrame(tick);
        } catch {
          restoreAll();
        }
      };

      // Set initial 'A' frame immediately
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
