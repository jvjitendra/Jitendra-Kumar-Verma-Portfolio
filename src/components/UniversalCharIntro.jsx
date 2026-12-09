import { useEffect } from 'react';

const DURATION_MS = 500;

const EXCLUDED_SELECTOR =
  'svg, canvas, script, style, noscript, textarea, input, select, option, [data-no-char-roll], .sr-only';

const sequenceCache = new Map();

function getCharSequence(target) {
  const cached = sequenceCache.get(target);
  if (cached) return cached;

  if (target === 'A') {
    const seq = ['A'];
    sequenceCache.set(target, seq);
    return seq;
  }

  const code = target.charCodeAt(0);
  let seq;

  if (code >= 65 && code <= 90) {
    // Uppercase A-Z: smooth 5-step interpolation from 'A' (65) to target
    const span = code - 65;
    if (span <= 5) {
      seq = [];
      for (let c = 65; c <= code; c++) seq.push(String.fromCharCode(c));
    } else {
      seq = [
        'A',
        String.fromCharCode(65 + Math.round(span * 0.25)),
        String.fromCharCode(65 + Math.round(span * 0.5)),
        String.fromCharCode(65 + Math.round(span * 0.75)),
        String.fromCharCode(code - 1),
        target,
      ];
    }
  } else if (code >= 97 && code <= 122) {
    // Lowercase a-z: smooth 6-step ramp from 'A' -> uppercase/lowercase bridge -> target
    const span = code - 97;
    seq = [
      'A',
      'M',
      'a',
      String.fromCharCode(97 + Math.round(span * 0.45)),
      String.fromCharCode(97 + Math.round(span * 0.8)),
      target,
    ];
  } else if (code >= 48 && code <= 57) {
    // Digits 0-9: smooth 5-step ramp from 'A' -> '0' -> target
    const span = code - 48;
    seq = [
      'A',
      'M',
      '0',
      String.fromCharCode(48 + Math.round(span * 0.5)),
      target,
    ];
  } else {
    // Punctuation / symbols / Unicode: smooth 5-step ramp
    seq = ['A', 'H', 'O', 'V', target];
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

      let current;
      while ((current = walker.nextNode())) {
        const original = current.nodeValue;
        const sequences = new Array(original.length);
        for (let j = 0; j < original.length; j++) {
          const ch = original[j];
          sequences[j] = /\s/.test(ch) ? null : getCharSequence(ch);
        }
        entries.push({
          node: current,
          original,
          sequences,
          lastRendered: original,
        });
      }

      if (entries.length === 0) {
        return undefined;
      }

      const startTime = performance.now();

      const tick = (now) => {
        try {
          const elapsed = now - startTime;
          const linearProgress = Math.min(1, Math.max(0, elapsed / DURATION_MS));

          if (linearProgress >= 1) {
            restoreAll();
            return;
          }

          const easedProgress = easeOutCubic(linearProgress);

          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            const { node, original, sequences } = entry;
            if (!node.isConnected) continue;

            let out = '';
            for (let j = 0; j < original.length; j++) {
              const seq = sequences[j];
              if (seq === null) {
                out += original[j];
              } else {
                const idx = Math.min(seq.length - 1, Math.floor(easedProgress * seq.length));
                out += seq[idx];
              }
            }

            if (entry.lastRendered !== out) {
              entry.lastRendered = out;
              node.nodeValue = out;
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
