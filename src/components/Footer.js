import React from 'react';
import { HashLink } from 'react-router-hash-link';
import logoIcon from '../images/logo-icon.png';
import NAV from './Navbar/NavLinks';

const Footer = () => (
  <footer className="relative overflow-hidden pt-20 md:pt-28" aria-labelledby="footer-title">
    <h2 id="footer-title" className="sr-only">Company information</h2>
    <div className="shell">
      <div className="grid gap-12 border-t border-white/10 pt-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img src={logoIcon} alt="" width="40" height="40" className="h-10 w-10" style={{ filter: 'brightness(0) invert(1)' }} />
            <p className="text-2xl font-semibold tracking-tight text-white">Keelbit Software s. r. o.</p>
          </div>
          <address className="mt-6 space-y-1 not-italic leading-relaxed text-muted">
            <p>Jablonec 36</p>
            <p>900 86 Jablonec</p>
          </address>
          <dl className="mt-4 grid max-w-xs grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-sm text-muted">
            <dt className="text-white/50">IČO</dt>
            <dd>47994762</dd>
            <dt className="text-white/50">DIČ</dt>
            <dd>2024172722</dd>
          </dl>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Links</p>
          <ul className="mt-5 space-y-3">
            {[...NAV, { id: 'contact', label: 'Contact', to: '/contact#contact' }].map(n => (
              <li key={n.id}>
                <HashLink smooth to={n.to} className="group inline-flex items-center text-lg text-white/80 transition-colors hover:text-white">
                  <span className="mr-0 h-px w-0 bg-signal transition-all duration-500 group-hover:mr-2 group-hover:w-4" aria-hidden="true" />
                  {n.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Contact</p>
          <a href="mailto:info@keelbit.com" className="mt-5 inline-block text-lg text-white/80 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-signal">
            info@keelbit.com
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-8 flex items-center gap-3 rounded-full border border-white/10 px-4 py-2 text-sm text-muted transition-colors hover:border-white/30 hover:text-white"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 -rotate-90" fill="none" aria-hidden="true">
              <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Back to top
          </button>
        </div>
      </div>
    </div>

    <div className="shell relative mt-16">
      <div className="flex flex-col items-start justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center">
        <p>Copyright © {new Date().getFullYear()} Keelbit Software s. r. o. All rights reserved.</p>
        <p>Engineered in Slovakia</p>
      </div>
    </div>

    {/* Oversized outlined wordmark */}
    <div aria-hidden="true" className="relative mt-6 select-none overflow-hidden">
      <p
        className="footer-mark -mb-[0.18em] text-center font-semibold leading-[0.8] tracking-[-0.01em]"
        style={{ fontSize: 'clamp(4.5rem, 21vw, 20rem)' }}
      >
        KEELBIT
      </p>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
    </div>

  </footer>
);

export default Footer;
