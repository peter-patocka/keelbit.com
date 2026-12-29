import React, { useEffect, useRef } from 'react';
import KeelCanvas from './hero/KeelCanvas';
import { MagneticButton, SplitText } from './ui';
import { canHover } from '../hooks/motion';

const capabilities = [
  'Cloud-native solutions',
  'Open-source customization',
  'Digital transformation',
  'Microservices',
  'Containers',
  'Serverless',
  'High-availability databases',
  'Legacy modernization',
  'Managed infrastructure',
];

const Hero = () => {
  const ref = useRef(null);

  // Cursor-following light inside the hero (desktop only).
  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover()) return undefined;
    let raf = 0;
    const move = e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - r.left}px`);
        el.style.setProperty('--sy', `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="intro"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      style={{ '--sx': '70%', '--sy': '40%' }}
    >
      {/* Layered background: depth gradient, blueprint grid, light blobs, spotlight */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,#0e1a44_0%,#070b18_45%,#05070d_75%)]" />
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_65%_45%,#000,transparent)]" />
        <div className="blob left-[55%] top-[8%] h-[38vw] w-[38vw] bg-[#2448d8]/25" style={{ animation: 'float-a 18s ease-in-out infinite' }} />
        <div className="blob left-[70%] top-[45%] h-[22vw] w-[22vw] bg-[#ffb547]/10" style={{ animation: 'float-b 22s ease-in-out infinite' }} />
        <div className="absolute inset-0 bg-[radial-gradient(500px_circle_at_var(--sx)_var(--sy),rgba(134,162,255,0.10),transparent_60%)]" />
      </div>

      <KeelCanvas className="absolute inset-0 -z-10 h-full w-full opacity-80 lg:opacity-100" />

      <div className="shell flex flex-1 flex-col justify-end pb-12 pt-[46svh] sm:pt-[40svh] lg:justify-center lg:pb-10 lg:pt-36">
        <div className="max-w-[46rem]">
          <div className="eyebrow mb-7" data-reveal="fade" style={{ '--d': 100 }}>
            Keelbit Software · Software development
          </div>

          <h1 id="hero-title" className="display text-[clamp(2.9rem,8.2vw,7.25rem)] text-white">
            <SplitText text="Building scalable tech for the *future.*" delay={150} step={80} />
          </h1>

          <p
            className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl"
            data-reveal
            style={{ '--d': 650 }}
          >
            We empower businesses to transform and scale through robust,
            cloud-ready solutions.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" data-reveal style={{ '--d': 800 }}>
            <MagneticButton to="/contact" variant="primary">
              Learn more<span className="sr-only"> about working with Keelbit</span>
            </MagneticButton>
            <MagneticButton hash="/#services" variant="ghost">Explore services</MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom meta strip */}
      <div className="shell relative hidden pb-6 sm:block" data-reveal="fade" style={{ '--d': 1100 }}>
        <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <div className="hidden sm:block">
            <span className="text-white/80">48.30°N 17.42°E</span>
            <span className="mx-3 opacity-40">/</span>
            Jablonec, Slovakia
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Stability · Scalability · Backbone
          </div>
          <a href="#about" className="flex items-center gap-3 rounded-md hover:text-white">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-white/15" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-white" style={{ animation: 'scroll-cue 2s var(--ease-in-out) infinite' }} />
            </span>
          </a>
        </div>
      </div>

      {/* Capabilities ticker */}
      <div className="relative border-y border-white/10 bg-ink/60 py-5 backdrop-blur-sm">
        <div className="marquee" aria-label="Capabilities">
          {[0, 1].map(k => (
            <ul key={k} className="marquee__track" aria-hidden={k === 1}>
              {capabilities.map(c => (
                <li key={c} className="flex items-center gap-14 whitespace-nowrap text-lg font-medium tracking-tight text-white/70">
                  {c}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z" fill="#ffb547" /></svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
