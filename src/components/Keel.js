import React, { useRef } from 'react';
import { SectionIndex } from './ui';
import { useScrollProgress } from '../hooks/motion';

const clamp01 = v => Math.max(0, Math.min(1, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const range = (p, a, b) => ease(clamp01((p - a) / (b - a)));

// isometric projection helpers (viewBox 640 × 540)
const CX = 280;
const CY = 392;
const iso = (u, v, h) => [CX + (u - v) * 0.866, CY + (u + v) * 0.5 - h];
const pts = arr => arr.map(p => p.join(',')).join(' ');

const layers = [
  { h: 0, label: 'Cloud infrastructure' },
  { h: 58, label: 'Backend systems' },
  { h: 116, label: 'Frameworks' },
  { h: 174, label: 'Containerized & microservice-based systems', cubes: true },
];

const Slab = ({ h, size = 84, t = 14, cubes, k, i }) => {
  const top = [iso(-size, -size, h), iso(size, -size, h), iso(size, size, h), iso(-size, size, h)];
  const left = [iso(-size, size, h), iso(size, size, h), iso(size, size, h - t), iso(-size, size, h - t)];
  const right = [iso(size, size, h), iso(size, -size, h), iso(size, -size, h - t), iso(size, size, h - t)];
  const style = {
    opacity: k,
    transform: `translateY(${(1 - k) * -60}px)`,
  };
  if (cubes) {
    const c = [];
    const n = 3;
    const cs = (size * 2) / n;
    // painter's order: back (small u+v) to front
    const order = [];
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) order.push([a, b]);
    order.sort((p, q) => p[0] + p[1] - (q[0] + q[1]));
    for (const [a, b] of order) {
        const u0 = -size + a * cs + 6;
        const v0 = -size + b * cs + 6;
        const u1 = u0 + cs - 12;
        const v1 = v0 + cs - 12;
        const hh = h + 22;
        const dk = clamp01(k * 1.6 - (a + b) * 0.12);
        c.push(
          <g key={`${a}${b}`} style={{ opacity: dk, transform: `translateY(${(1 - dk) * -24}px)` }}>
            <polygon points={pts([iso(u0, v1, hh), iso(u1, v1, hh), iso(u1, v1, h), iso(u0, v1, h)])} fill="#0f1d4d" stroke="#86A2FF" strokeOpacity="0.5" />
            <polygon points={pts([iso(u1, v1, hh), iso(u1, v0, hh), iso(u1, v0, h), iso(u1, v1, h)])} fill="#0b1638" stroke="#86A2FF" strokeOpacity="0.5" />
            <polygon points={pts([iso(u0, v0, hh), iso(u1, v0, hh), iso(u1, v1, hh), iso(u0, v1, hh)])} fill={a === 2 && b === 0 ? '#FFB547' : '#1b3aa8'} fillOpacity={a === 2 && b === 0 ? 0.9 : 0.55} stroke="#86A2FF" strokeOpacity="0.8" />
          </g>
        );
    }
    return <g style={style} className="transition-none">{c}</g>;
  }
  return (
    <g style={style}>
      <polygon points={pts(left)} fill="#0f1d4d" stroke="#86A2FF" strokeOpacity="0.45" />
      <polygon points={pts(right)} fill="#0a1433" stroke="#86A2FF" strokeOpacity="0.45" />
      <polygon points={pts(top)} fill={i === 0 ? '#14286e' : '#122259'} fillOpacity="0.92" stroke="#86A2FF" strokeOpacity="0.85" />
      {/* circuit traces on the top face */}
      {[-42, 0, 42].map(o => {
        const a = iso(-size + 14, o, h);
        const b = iso(size - 14, o, h);
        return <line key={o} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#86A2FF" strokeOpacity="0.28" strokeDasharray="3 5" />;
      })}
      {(() => {
        const n = iso(i % 2 ? 42 : -42, i % 2 ? -42 : 42, h);
        return <circle cx={n[0]} cy={n[1]} r="4" fill="#FFB547" style={{ animation: 'pulse-dot 2s ease-in-out infinite', transformOrigin: `${n[0]}px ${n[1]}px` }} />;
      })()}
    </g>
  );
};

const steps = [
  {
    title: ['Stability and ', 'Scalability'],
    text: 'In modern cloud-native development, a “keel” metaphorically represents the resilient, scalable base that supports containerized or microservice-based systems.',
  },
  {
    title: ['Foundation or ', 'Backbone'],
    text: 'Just as a keel stabilizes a ship, in software it symbolizes the core architecture or foundational infrastructure of an application (e.g., frameworks, backend systems, or cloud infrastructure).',
  },
];

const Keel = () => {
  const ref = useRef(null);
  const p = useScrollProgress(ref, { mode: 'sticky' });

  const keelK = range(p, 0.02, 0.2);
  const layerK = layers.map((_, i) => range(p, 0.16 + i * 0.12, 0.3 + i * 0.12));
  const stepIdx = p < 0.52 ? 0 : 1;

  const keelA = iso(-170, 0, -40);
  const keelB = iso(170, 0, -40);
  const keelLen = Math.hypot(keelB[0] - keelA[0], keelB[1] - keelA[1]);

  return (
    <section
      ref={ref}
      id="keel"
      aria-labelledby="keel-title"
      className="relative h-[280vh] bg-[#060b1a]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* blueprint background */}
        <div aria-hidden="true" className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-60" style={{ backgroundSize: '32px 32px' }} />
          <div className="bg-grid absolute inset-0 opacity-70" style={{ backgroundSize: '160px 160px' }} />
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_55%,rgba(36,72,216,0.22),transparent_70%),linear-gradient(to_bottom,#05070d,transparent_20%,transparent_80%,#05070d)]" />
        </div>

        <div className="shell relative grid h-full grid-rows-[minmax(0,1fr)_auto] gap-4 pb-8 pt-24 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-10 lg:py-0">
          {/* Text column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <SectionIndex n="03" label="The keel" />
            <h2 id="keel-title" className="sr-only">The keel: stability, scalability and the foundation of your software</h2>
            <div className="relative mt-6 min-h-[15rem] sm:min-h-[13rem] lg:min-h-[22rem]">
              {steps.map((s, i) => {
                const on = i === stepIdx;
                return (
                  <div
                    key={i}
                    className="absolute inset-0 transition-all duration-700"
                    style={{
                      opacity: on ? 1 : 0,
                      transform: on ? 'none' : `translateY(${i < stepIdx ? -24 : 24}px)`,
                      transitionTimingFunction: 'var(--ease-out)',
                    }}
                    aria-hidden={!on}
                  >
                    <h3 className="display text-[clamp(2.1rem,4.4vw,4rem)] text-white">
                      {s.title[0]}
                      <span className="serif-accent text-brand-soft">{s.title[1]}</span>
                    </h3>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">{s.text}</p>
                  </div>
                );
              })}
            </div>
            {/* progress rail */}
            <div className="mt-2 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted" aria-hidden="true">
              <span className={stepIdx === 0 ? 'text-white' : ''}>01</span>
              <span className="relative h-px w-32 bg-white/15">
                <span className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${p * 100}%` }} />
              </span>
              <span className={stepIdx === 1 ? 'text-white' : ''}>02</span>
            </div>
          </div>

          {/* Diagram */}
          <div className="order-1 flex min-h-0 items-center justify-center lg:order-2 lg:col-span-7">
            <svg viewBox="96 84 540 456" className="h-auto max-h-full w-full lg:max-h-[78svh]" role="img" aria-label="Architecture stack resting on a keel: cloud infrastructure, backend systems, frameworks and containerized services">
              {/* lofting lines (hull profile) drawn progressively */}
              <g fill="none" stroke="#86A2FF" strokeOpacity="0.18">
                {[0, 1, 2, 3].map(i => (
                  <path
                    key={i}
                    d={`M40 ${300 + i * 26} C 160 ${430 + i * 22}, 440 ${430 + i * 22}, 600 ${250 + i * 30}`}
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset={1 - range(p, 0, 0.25 + i * 0.05)}
                  />
                ))}
              </g>

              {/* the keel */}
              <line x1={keelA[0]} y1={keelA[1]} x2={keelB[0]} y2={keelB[1]} stroke="#FFB547" strokeOpacity="0.2" strokeWidth="12" strokeLinecap="round" strokeDasharray={keelLen} strokeDashoffset={keelLen * (1 - keelK)} />
              <line x1={keelA[0]} y1={keelA[1]} x2={keelB[0]} y2={keelB[1]} stroke="#FFB547" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={keelLen} strokeDashoffset={keelLen * (1 - keelK)} />
              <g style={{ opacity: keelK }}>
                <text x={keelB[0] + 14} y={keelB[1] + 4} fill="#FFB547" fontSize="12" fontFamily="JetBrains Mono, monospace" letterSpacing="2">KEEL</text>
                {/* struts from keel to base slab */}
                {[-60, 0, 60].map(u => {
                  const a = iso(u, 0, -40);
                  const b = iso(u, 0, -14);
                  return <line key={u} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#FFB547" strokeOpacity="0.6" strokeDasharray="2 3" />;
                })}
              </g>

              {layers.map((l, i) => (
                <Slab key={i} i={i} h={l.h} k={layerK[i]} cubes={l.cubes} />
              ))}

              {/* leader labels */}
              {layers.map((l, i) => {
                const a = iso(84, -84, l.h + (l.cubes ? 12 : -6));
                const k = layerK[i];
                return (
                  <g key={l.label} style={{ opacity: k }}>
                    <line x1={a[0] + 4} y1={a[1]} x2={a[0] + 34 * k} y2={a[1]} stroke="#86A2FF" strokeOpacity="0.6" />
                    <circle cx={a[0]} cy={a[1]} r="2.5" fill="#86A2FF" />
                    <text x={a[0] + 40} y={a[1] + 4} fill="#E9EDF6" fontSize="12" fontFamily="JetBrains Mono, monospace">
                      {l.cubes ? 'Services' : l.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Keel;
