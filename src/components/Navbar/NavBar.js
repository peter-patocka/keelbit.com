import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HashLink } from 'react-router-hash-link';
import { useLocation } from 'react-router-dom';
import NAV from './NavLinks';
import logo from '../../images/logo-menu.png';
import { MagneticButton } from '../ui';

/** Which section id is currently under the nav line. */
function useScrollSpy(ids, enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach(el => io.observe(el));
    // clear when back in the hero
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids, enabled]);
  return active;
}

// Nav sections plus the in-between sections, so the indicator clears there.
const ids = [...NAV.map(n => n.id), 'keel', 'cta'];

const NavBar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const spied = useScrollSpy(ids, pathname === '/');
  const active = NAV.some(n => n.id === spied) ? spied : null;
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sliding indicator follows hover, falls back to the active section.
  const target = hovered || active;
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const el = target && list.querySelector(`[data-id="${target}"]`);
    if (!el) {
      setIndicator(s => ({ ...s, visible: false }));
      return;
    }
    setIndicator({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
  }, [target]);

  // Mobile menu: lock scroll, close on Escape / route change.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="shell">
        <nav
          aria-label="Primary"
          className={`mt-3 flex items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500 ${
            scrolled || open
              ? 'border border-white/10 bg-ink/80 py-2 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border border-transparent py-3'
          }`}
        >
          <HashLink smooth to="/#intro" className="relative z-10 flex items-center rounded-md" aria-label="Keelbit — home">
            <img src={logo} alt="Keelbit" width="128" height="32" className="h-7 w-auto md:h-8" style={{ filter: 'brightness(0) invert(1)' }} />
          </HashLink>

          <div className="hidden items-center gap-2 lg:flex">
            <ul ref={listRef} className="relative flex items-center" onMouseLeave={() => setHovered(null)}>
              <span
                aria-hidden="true"
                className="absolute top-0 h-full rounded-full bg-white/[0.07] transition-all duration-500"
                style={{
                  transform: `translateX(${indicator.x}px)`,
                  width: indicator.w,
                  opacity: indicator.visible ? 1 : 0,
                  transitionTimingFunction: 'var(--ease-out)',
                }}
              />
              {NAV.map(n => (
                <li key={n.id}>
                  <HashLink
                    smooth
                    to={n.to}
                    data-id={n.id}
                    onMouseEnter={() => setHovered(n.id)}
                    onFocus={() => setHovered(n.id)}
                    onBlur={() => setHovered(null)}
                    aria-current={active === n.id ? 'location' : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                      active === n.id ? 'text-white' : 'text-muted hover:text-white'
                    }`}
                  >
                    {n.label}
                    {active === n.id && (
                      <span aria-hidden="true" className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal" />
                    )}
                  </HashLink>
                </li>
              ))}
            </ul>
            <MagneticButton to="/contact" variant="primary" className="!min-h-[44px] !px-5 ml-2">
              Contact us
            </MagneticButton>
          </div>

          <button
            type="button"
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-white transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-white transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile overlay menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 -z-10 bg-ink/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="bg-grid absolute inset-0 opacity-40 mask-fade-y" aria-hidden="true" />
        <div className="shell relative flex h-full flex-col justify-between pb-10 pt-28">
          <ul className="space-y-2">
            {[...NAV, { id: 'contact', label: 'Contact', to: '/contact#contact' }].map((n, i) => (
              <li
                key={n.id}
                className="overflow-hidden"
              >
                <HashLink
                  smooth
                  to={n.to}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-2 text-5xl font-semibold tracking-tight text-white transition-transform duration-700 sm:text-6xl"
                  style={{
                    transform: open ? 'none' : 'translateY(110%)',
                    transitionDelay: open ? `${120 + i * 70}ms` : '0ms',
                    transitionTimingFunction: 'var(--ease-out)',
                  }}
                >
                  <span className="font-mono text-xs text-signal">0{i + 1}</span>
                  {n.label}
                </HashLink>
              </li>
            ))}
          </ul>
          <div className="space-y-1 font-mono text-xs uppercase tracking-widest text-muted">
            <p>Keelbit Software s. r. o.</p>
            <p>Jablonec 36, 900 86 Jablonec</p>
            <a className="text-white" href="mailto:info@keelbit.com" tabIndex={open ? 0 : -1}>info@keelbit.com</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
