import React from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { useMagnetic } from '../../hooks/motion';

export const ArrowIcon = ({ className = 'btn-arrow' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Magnetic call-to-action. `to` = router path, `hash` = HashLink target,
 * `href` = plain anchor.
 */
export const MagneticButton = ({ to, hash, href, variant = 'primary', children, className = '', arrow = true, ...rest }) => {
  const ref = useMagnetic(0.25);
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowIcon />}
    </>
  );
  if (hash) return <HashLink ref={ref} smooth to={hash} className={cls} {...rest}>{inner}</HashLink>;
  if (to) return <Link ref={ref} to={to} className={cls} {...rest}>{inner}</Link>;
  return <a ref={ref} href={href} className={cls} {...rest}>{inner}</a>;
};

/**
 * Splits text into masked words that slide up when the nearest
 * `[data-reveal]` ancestor (or the wrapper itself) becomes visible.
 * Words wrapped in *asterisks* render with the serif accent.
 */
export const SplitText = ({ text, as: Tag = 'span', className = '', delay = 0, step = 70, reveal = true }) => {
  const words = text.split(' ');
  return (
    <Tag className={className} data-reveal={reveal ? 'fade' : undefined}>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      {words.map((w, i) => {
        const accent = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        return (
          <React.Fragment key={i}>
            <span className="split-word" aria-hidden="true">
              <span style={{ '--d': delay + i * step }} className={accent ? 'serif-accent' : undefined}>
                {clean}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};

export const SectionIndex = ({ n, label, dark = false }) => (
  <div className={`eyebrow ${dark ? 'eyebrow--dark' : ''}`}>
    <span aria-hidden="true" className="opacity-60">{n}</span>
    <span>{label}</span>
  </div>
);
