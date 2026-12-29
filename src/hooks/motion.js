import { useEffect, useRef, useState } from 'react';

/** Live `prefers-reduced-motion` flag. */
export function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener(onChange);
    return () => {
      mq.removeEventListener ? mq.removeEventListener('change', onChange) : mq.removeListener(onChange);
    };
  }, []);
  return reduced;
}

/** True on devices whose primary pointer can hover (mouse / trackpad). */
export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Observes every `[data-reveal]` element (and `.split-word` parents marked
 * with data-reveal) inside the document and adds `.is-in` once visible.
 * Re-scans when the DOM changes so route transitions are covered.
 */
export function useRevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/** Whether `ref` is currently within the viewport (with margin). */
export function useInView(ref, rootMargin = '0px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/**
 * Scroll progress (0 → 1) of an element travelling through the viewport.
 * 0 = element top reaches viewport bottom (or top, with `mode: 'sticky'`),
 * 1 = element bottom reaches viewport bottom.
 * The value is written to a CSS variable (`--p`) on the element every frame
 * and also returned as React state, throttled to frames.
 */
export function useScrollProgress(ref, { mode = 'through' } = {}) {
  const [p, setP] = useState(0);
  const last = useRef(-1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let v;
      if (mode === 'sticky') {
        const total = r.height - vh;
        v = total > 0 ? -r.top / total : 0;
      } else {
        v = (vh - r.top) / (vh + r.height);
      }
      v = Math.min(1, Math.max(0, v));
      if (Math.abs(v - last.current) > 0.001) {
        last.current = v;
        el.style.setProperty('--p', v.toFixed(4));
        setP(v);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, mode]);
  return p;
}

/** Pointer-tracked CSS variables (--x / --y) for spotlight cards. */
export function spotlightHandlers() {
  return {
    onPointerMove: e => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
    },
  };
}

/** Magnetic pull towards the cursor; writes --mx/--my on the element. */
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover()) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const move = e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.setProperty('--mx', `${x * strength}px`);
      el.style.setProperty('--my', `${y * strength}px`);
    };
    const leave = () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return ref;
}
