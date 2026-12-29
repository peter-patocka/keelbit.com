import React, { useEffect, useRef, useState } from 'react';
import { SectionIndex, SplitText } from './ui';
import { spotlightHandlers, useInView, usePrefersReducedMotion } from '../hooks/motion';

const stages = [
  { name: 'Design', text: 'Architecture tailored to each client’s unique goals.' },
  { name: 'Develop', text: 'Scalable, reliable software using the latest tools and frameworks.' },
  { name: 'Manage', text: 'Smooth operations and fast issue resolution.' },
];

const Card = ({ className = '', children, ...rest }) => (
  <div className={`spot group p-6 md:p-8 ${className}`} {...spotlightHandlers()} {...rest}>
    {children}
  </div>
);

const Pipeline = () => {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const id = setInterval(() => setStage(s => (s + 1) % stages.length), 2400);
    return () => clearInterval(id);
  }, [inView, reduced]);

  return (
    <div ref={ref} className="mt-10">
      <div className="relative h-px bg-white/10" aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-soft to-signal transition-all duration-[1200ms]"
          style={{ width: reduced ? '100%' : `${(stage / (stages.length - 1)) * 100}%`, transitionTimingFunction: 'var(--ease-out)' }}
        />
        {stages.map((s, i) => (
          <span
            key={s.name}
            className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500 ${
              reduced || i <= stage ? 'border-signal bg-signal shadow-[0_0_18px_#ffb547]' : 'border-white/30 bg-ink'
            }`}
            style={{ left: `${(i / (stages.length - 1)) * 100}%` }}
          />
        ))}
      </div>
      <ol className="mt-8 grid gap-6 sm:grid-cols-3">
        {stages.map((s, i) => (
          <li
            key={s.name}
            className={`transition-opacity duration-500 ${reduced || i === stage ? 'opacity-100' : 'opacity-50'} ${
              i === 1 ? 'sm:text-center' : i === 2 ? 'sm:text-right' : ''
            }`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Step 0{i + 1}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{s.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

/* Small animated glyphs for the bento cards */
const LegacyGlyph = () => (
  <svg viewBox="0 0 200 90" className="h-24 w-full" fill="none" aria-hidden="true">
    <rect x="10" y="15" width="56" height="60" rx="6" stroke="#9AA5BD" strokeOpacity="0.5" strokeDasharray="3 4" />
    <path d="M78 45h34" stroke="#FFB547" strokeWidth="1.5" className="[stroke-dasharray:4_6] [animation:dash-flow_1.4s_linear_infinite]" />
    <path d="m106 39 6 6-6 6" stroke="#FFB547" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {[0, 1, 2].map(r => [0, 1, 2].map(c => (
      <rect
        key={`${r}${c}`}
        x={124 + c * 22}
        y={15 + r * 21}
        width="16"
        height="16"
        rx="4"
        fill="#3461FF"
        fillOpacity={0.25 + ((r + c) % 3) * 0.2}
        stroke="#86A2FF"
        strokeOpacity="0.7"
        className="transition-transform duration-500 group-hover:-translate-y-1"
        style={{ transitionDelay: `${(r + c) * 50}ms` }}
      />
    )))}
  </svg>
);

const AgilityGlyph = () => (
  <svg viewBox="0 0 200 90" className="h-24 w-full" fill="none" aria-hidden="true">
    {Array.from({ length: 16 }).map((_, i) => (
      <rect
        key={i}
        x={8 + i * 12}
        y="20"
        width="6"
        height="50"
        rx="3"
        fill={i === 11 ? '#FFB547' : '#86A2FF'}
        fillOpacity={i === 11 ? 1 : 0.55}
        style={{
          transformOrigin: `${11 + i * 12}px 45px`,
          animation: `agility 2.2s ${i * 0.08}s ease-in-out infinite`,
        }}
      />
    ))}
  </svg>
);

const StreamlineGlyph = () => (
  <svg viewBox="0 0 200 90" className="h-24 w-full" fill="none" aria-hidden="true">
    <path
      d="M10 45c20-40 30 40 50 0s30-30 40 0 30 30 40-10 30 20 50 10"
      stroke="#9AA5BD"
      strokeOpacity="0.45"
      className="transition-opacity duration-500 group-hover:opacity-0"
    />
    <path
      d="M10 45h180"
      stroke="#86A2FF"
      strokeWidth="2"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
      className="transition-[stroke-dashoffset] duration-700 group-hover:[stroke-dashoffset:0]"
    />
    <circle cx="10" cy="45" r="4" fill="#86A2FF" />
    <circle cx="190" cy="45" r="4" fill="#FFB547" />
  </svg>
);

/* Network growing from a single node to an organisation-scale graph */
const ScaleGraph = () => {
  const ref = useRef(null);
  const inView = useInView(ref);
  const nodes = [
    [100, 110, 0], [60, 70, 1], [150, 64, 1], [56, 150, 1], [146, 156, 1],
    [24, 40, 2], [100, 24, 2], [182, 30, 2], [190, 110, 2], [178, 196, 2], [100, 200, 2], [20, 196, 2], [14, 104, 2],
  ];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [2, 6], [2, 7], [2, 8], [4, 8], [4, 9], [4, 10], [3, 10], [3, 11], [3, 12], [1, 12]];
  return (
    <svg ref={ref} viewBox="0 0 204 220" className="mx-auto h-56 w-full max-w-[260px]" fill="none" aria-hidden="true">
      {edges.map(([a, b], i) => {
        const tier = Math.max(nodes[a][2], nodes[b][2]);
        return (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke="#86A2FF"
            strokeOpacity="0.4"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={inView ? 0 : 1}
            style={{ transition: `stroke-dashoffset 900ms var(--ease-out) ${tier * 450}ms` }}
          />
        );
      })}
      {nodes.map(([x, y, tier], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={tier === 0 ? 7 : tier === 1 ? 5 : 3.5}
          fill={tier === 0 ? '#FFB547' : '#0a0f1c'}
          stroke={tier === 0 ? '#FFB547' : '#86A2FF'}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'scale(1)' : 'scale(0)',
            transformOrigin: `${x}px ${y}px`,
            transition: `opacity 500ms ${tier * 450 + 300}ms, transform 700ms var(--ease-out) ${tier * 450 + 300}ms`,
          }}
        />
      ))}
    </svg>
  );
};

const Approach = () => (
  <section id="approach" aria-labelledby="approach-title" className="relative py-24 md:py-36">
    <div className="shell">
      <div className="max-w-3xl">
        <div data-reveal><SectionIndex n="04" label="Approach" /></div>
        <h2 id="approach-title" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.75rem)] text-white">
          <SplitText text="Meaningful technology *that works.*" step={60} />
        </h2>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        <Card className="flex flex-col justify-between md:col-span-2 lg:col-span-4" data-reveal>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h3 className="max-w-md text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Designing, developing, and managing scalable applications and infrastructure.
            </h3>
            <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">End to end</span>
          </div>
          <Pipeline />
        </Card>

        <Card className="flex flex-col md:col-span-2 lg:col-span-2" data-reveal style={{ '--d': 100 }}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Organizations of all sizes</p>
          <div className="my-6 flex flex-1 items-center">
            <ScaleGraph />
          </div>
          <h3 className="text-2xl font-semibold tracking-tight text-white">From startups to enterprises</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">We work closely with organizations of all sizes.</p>
        </Card>

        {[
          { t: 'Modernize legacy systems', d: 'Legacy codebases moved into flexible architectures built for change and growth.', G: LegacyGlyph },
          { t: 'Unlock agility', d: 'Software that adapts and grows with your business.', G: AgilityGlyph },
          { t: 'Streamline operations', d: 'Reduced maintenance, minimized long-term costs.', G: StreamlineGlyph },
        ].map(({ t, d, G }, i) => (
          <Card key={t} className={`lg:col-span-2 ${i === 2 ? 'md:col-span-2 lg:col-span-2' : ''}`} data-reveal style={{ '--d': i * 100 }}>
            <G />
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Approach;
