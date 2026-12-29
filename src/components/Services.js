import React, { useRef, useState } from 'react';
import { SectionIndex, SplitText } from './ui';
import { spotlightHandlers, usePrefersReducedMotion } from '../hooks/motion';
import {
  AppDevIllustration,
  ModernizationIllustration,
  HostingIllustration,
  DatabaseIllustration,
} from './services/Illustrations';

const services = [
  {
    id: 'development',
    title: 'Application Development',
    text: 'We create custom applications that meet your exact needs, optimized for performance. Our team builds scalable, reliable software using the latest tools and frameworks.',
    tags: ['Custom software', 'Performance', 'Modern frameworks'],
    Illustration: AppDevIllustration,
  },
  {
    id: 'modernization',
    title: 'Application Modernization',
    text: 'Upgrade outdated systems with microservices, containers, and serverless solutions. We modernize legacy codebases into flexible architectures built for change and growth.',
    tags: ['Microservices', 'Containers', 'Serverless'],
    Illustration: ModernizationIllustration,
  },
  {
    id: 'hosting',
    title: 'Hosting and Managed Services',
    text: 'Focus on your core business while we manage your infrastructure. Our 24/7 support and software engineers ensure smooth operations and fast issue resolution at all times.',
    tags: ['Infrastructure', 'Operations', 'Issue resolution'],
    Illustration: HostingIllustration,
  },
  {
    id: 'database',
    title: 'Database Services',
    text: 'Migrate and modernize databases with high-availability, cloud-based alternatives. We support your data operations with scalable performance and reduced maintenance.',
    tags: ['Migration', 'High availability', 'Cloud-based'],
    Illustration: DatabaseIllustration,
  },
];

const Tilt = ({ children, className = '' }) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const spot = spotlightHandlers();
  const onMove = e => {
    spot.onPointerMove(e);
    if (reduced || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1400px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spot transition-transform duration-500 ease-out ${className}`}
    >
      {children}
    </div>
  );
};

const Services = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const reduced = usePrefersReducedMotion();
  const current = services[active];

  const onKeyDown = e => {
    const n = services.length;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabs.current[next] && tabs.current[next].focus();
    }
  };

  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-soft/40 to-transparent" />
        <div className="blob -left-40 top-1/3 h-[480px] w-[480px] bg-brand/15" style={{ animation: 'float-b 20s ease-in-out infinite' }} />
      </div>

      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div data-reveal><SectionIndex n="02" label="Services" /></div>
            <h2 id="services-title" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.75rem)] text-white">
              <SplitText text="Software that performs, adapts, and *grows.*" step={60} />
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted md:col-span-5" data-reveal style={{ '--d': 200 }}>
            Our team leverages years of experience and proven tools to deliver software that performs,
            adapts, and grows with your business.
          </p>
        </div>

        {/* Desktop: interactive explorer */}
        <div className="mt-16 hidden gap-6 lg:grid lg:grid-cols-12" data-reveal>
          <div role="tablist" aria-label="Services" aria-orientation="vertical" className="col-span-5 flex flex-col" onKeyDown={onKeyDown}>
            {services.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  ref={el => (tabs.current[i] = el)}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${s.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex items-center gap-6 border-t border-white/10 py-7 pl-2 text-left transition-colors last:border-b ${
                    on ? 'text-white' : 'text-white/45 hover:text-white/80'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[-1px] h-px bg-gradient-to-r from-signal to-brand-soft transition-all duration-700"
                    style={{ width: on ? '100%' : '0%', transitionTimingFunction: 'var(--ease-out)' }}
                  />
                  <span className={`font-mono text-xs transition-colors ${on ? 'text-signal' : ''}`}>0{i + 1}</span>
                  <span className="text-[1.7rem] font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1 xl:text-3xl">
                    {s.title}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className={`ml-auto mr-2 h-5 w-5 shrink-0 transition-all duration-500 ${on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}
                    fill="none"
                  >
                    <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              );
            })}
          </div>

          <div className="col-span-7">
            <Tilt className="h-full">
              <div
                key={current.id}
                role="tabpanel"
                id={`panel-${current.id}`}
                aria-labelledby={`tab-${current.id}`}
                className="panel-in flex h-full flex-col p-8"
              >
                <div className="relative aspect-[48/30] overflow-hidden rounded-2xl border border-white/5 bg-ink-2/60">
                  <current.Illustration reduced={reduced} />
                </div>
                <div className="mt-8 grid grid-cols-12 gap-6">
                  <p className="col-span-8 text-[17px] leading-relaxed text-white/80">{current.text}</p>
                  <ul className="col-span-4 flex flex-col items-end gap-2">
                    {current.tags.map(t => (
                      <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Tilt>
          </div>
        </div>

        {/* Mobile & tablet: stacked cards */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
          {services.map((s, i) => (
            <li key={s.id} className="spot p-5" data-reveal style={{ '--d': (i % 2) * 100 }} {...spotlightHandlers()}>
              <div className="aspect-[48/30] overflow-hidden rounded-xl border border-white/5 bg-ink-2/60">
                <s.Illustration reduced={reduced} />
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
                <h3 className="text-2xl font-semibold tracking-tight text-white">{s.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{s.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.tags.map(t => (
                  <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
