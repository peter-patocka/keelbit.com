import React from 'react';
import { Link } from 'react-router-dom';
import { SplitText } from './ui';
import { useMagnetic } from '../hooks/motion';
import Contours from './ui/Contours';

const Cta = () => {
  const btn = useMagnetic(0.35);
  return (
    <section id="cta" aria-labelledby="cta-title" className="relative px-3 pb-3 md:px-5 md:pb-5">
      <div className="grain relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-[#0a1645] md:rounded-[40px]">
        {/* animated gradient mesh */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="blob -left-[10%] -top-[30%] h-[70%] w-[60%] bg-[#3461ff]/60" style={{ animation: 'float-a 16s ease-in-out infinite' }} />
          <div className="blob -bottom-[30%] right-[-5%] h-[80%] w-[55%] bg-[#1e3a8a]" style={{ animation: 'float-b 19s ease-in-out infinite' }} />
          <div className="blob bottom-[10%] left-[40%] h-[30%] w-[25%] bg-[#ffb547]/25" style={{ animation: 'float-a 23s ease-in-out infinite reverse' }} />
          <Contours rings={14} color="#c9d5ff" animated className="absolute -right-[20%] top-1/2 h-[160%] w-auto -translate-y-1/2 opacity-[0.22]" />
        </div>

        <div className="shell grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow !text-white/70" data-reveal>Let’s connect</p>
            <h2 id="cta-title" className="display mt-6 text-[clamp(2.4rem,6vw,5.5rem)] text-white">
              <SplitText text="Ready to take your business to the *next level?*" step={55} />
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/75 md:text-xl" data-reveal style={{ '--d': 400 }}>
              Let’s connect and build something exceptional <span className="font-semibold text-white">together!</span>
            </p>
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end" data-reveal="scale" style={{ '--d': 300 }}>
            <Link
              ref={btn}
              to="/contact"
              className="conic-ring btn group relative !h-44 !w-44 !min-h-0 !rounded-full !p-0 text-center md:!h-56 md:!w-56"
              style={{ background: 'rgba(5,7,13,0.55)', backdropFilter: 'blur(10px)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.14), 0 30px 80px -30px rgba(0,0,0,0.8)' }}
            >
              <span className="absolute inset-3 rounded-full bg-white transition-transform duration-700 [transition-timing-function:var(--ease-out)] scale-0 group-hover:scale-100" aria-hidden="true" />
              <span className="relative flex flex-col items-center gap-2 text-white transition-colors duration-500 group-hover:text-ink">
                <svg viewBox="0 0 20 20" className="h-7 w-7 -rotate-45 transition-transform duration-500 group-hover:rotate-0" fill="none" aria-hidden="true">
                  <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-base font-semibold md:text-lg">Send a message</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
