import React, { useRef } from 'react';
import { MagneticButton, SectionIndex } from './ui';
import { useScrollProgress } from '../hooks/motion';
import Contours from './ui/Contours';

const statement =
  'Keelbit Software s. r. o. is a software development company focused on cloud-native solutions, open-source customization, and digital transformation.';
const highlight = new Set(['cloud-native', 'open-source', 'digital', 'transformation.']);

const principles = [
  {
    word: 'Fast',
    text: 'Systems built with modern frameworks that perform reliably while minimizing long-term costs.',
    icon: <path d="M18 3 7 18h8l-2 11 12-16h-8l1-10Z" />,
  },
  {
    word: 'Secure',
    text: 'Security and performance are at the core of everything we do.',
    icon: <path d="M16 3 6 7v8c0 6.5 4.3 11.7 10 14 5.7-2.3 10-7.5 10-14V7L16 3Zm-4 13 3 3 6-6" />,
  },
  {
    word: 'Future-ready',
    text: 'We unlock agility, modernize legacy systems and streamline operations.',
    icon: <path d="M4 24h6l4-10 4 6 4-12 6 16M4 28h24" />,
  },
];

/** Statement whose words light up as the section scrolls through. */
const ScrollLitStatement = () => {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const words = statement.split(' ');
  // map progress window (0.12 → 0.55) onto words
  const lit = Math.max(0, Math.min(1, (p - 0.12) / 0.43)) * words.length;
  return (
    <h2 ref={ref} className="display text-[clamp(2rem,4.6vw,4.25rem)] !leading-[1.06] text-paper-ink">
      <span className="sr-only">{statement}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const on = i < lit;
          const accent = highlight.has(w);
          return (
            <span
              key={i}
              className={`transition-[color,opacity] duration-500 ${accent ? 'serif-accent' : ''}`}
              style={{
                opacity: on ? 1 : 0.5, // unlit words still meet 3:1 for large text
                color: on && accent ? '#1e3a8a' : undefined,
              }}
            >
              {w}{' '}
            </span>
          );
        })}
      </span>
    </h2>
  );
};

const Intro = () => (
  <section id="about" aria-label="About Keelbit" className="relative overflow-hidden bg-paper py-24 text-paper-ink md:py-36">
    {/* soft contour lines (bathymetry) */}
    <Contours rings={11} color="#1e3a8a" className="pointer-events-none absolute -right-48 -top-48 h-[760px] w-[760px] opacity-40" />

    <div className="shell relative">
      <div className="mb-12 flex items-center justify-between" data-reveal>
        <SectionIndex n="01" label="About" dark />
        <span className="hidden font-mono text-xs uppercase tracking-[0.16em] text-[#4a5368] sm:block">Keelbit Software s. r. o.</span>
      </div>

      <div className="max-w-[64rem]">
        <ScrollLitStatement />
      </div>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
        <div className="md:col-span-4" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4a5368]">What we do</p>
          <p className="mt-4 text-2xl font-medium leading-snug tracking-tight">
            Designing, developing, and managing scalable applications and infrastructure.
          </p>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-[#3b4357] md:col-span-7 md:col-start-6">
          <p data-reveal style={{ '--d': 100 }}>
            We specialize in designing, developing, and managing scalable applications and
            infrastructure tailored to each client’s unique goals. With deep expertise in modern frameworks,
            our engineers build systems that perform reliably while minimizing long-term costs.
          </p>
          <p data-reveal style={{ '--d': 200 }}>
            Security and performance are at the core of everything we do. We work closely with
            organizations of all sizes to unlock agility, modernize legacy systems, and
            streamline operations. From startups to enterprises, our mission is to deliver
            meaningful technology that works.
          </p>
        </div>
      </div>

      {/* Principles: Fast, secure, and future-ready. */}
      <ul className="mt-20 grid border-t border-paper-ink/15 md:mt-28 md:grid-cols-3">
        {principles.map((pr, i) => (
          <li
            key={pr.word}
            className="group relative border-b border-paper-ink/15 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0"
            data-reveal
            style={{ '--d': i * 120 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#4a5368]">0{i + 1}</span>
              <svg
                viewBox="0 0 32 32"
                className="h-8 w-8 text-brand-deep transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {pr.icon}
              </svg>
            </div>
            <h3 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
              {pr.word}
              {i < 2 ? <span className="text-brand-deep">,</span> : <span className="text-brand-deep">.</span>}
            </h3>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[#3b4357]">{pr.text}</p>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand-deep transition-all duration-700 group-hover:w-full md:first:left-0" aria-hidden="true" />
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between" data-reveal>
        <p className="text-xl font-medium tracking-tight">Fast, secure, and future-ready.</p>
        <MagneticButton to="/contact" variant="dark">Contact us</MagneticButton>
      </div>
    </div>
  </section>
);

export default Intro;
