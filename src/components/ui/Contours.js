import React from 'react';

/** Organic concentric contour lines, like a depth (bathymetry) chart. */
function contourPath(i, rings, cx, cy) {
  const R = 30 + i * (160 / rings);
  let d = '';
  for (let k = 0; k <= 96; k++) {
    const th = (k / 96) * Math.PI * 2;
    const r = R * (1 + 0.09 * Math.sin(3 * th + i * 0.45) + 0.05 * Math.cos(5 * th - i * 0.3) + 0.03 * Math.sin(7 * th + i));
    const x = cx + Math.cos(th) * r;
    const y = cy + Math.sin(th) * r * 0.86;
    d += `${k === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

const Contours = ({ rings = 10, color = 'currentColor', className = '', animated = false }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 400 400" fill="none">
    {Array.from({ length: rings }).map((_, i) => (
      <path
        key={i}
        d={contourPath(i, rings, 200, 200)}
        stroke={color}
        strokeOpacity={0.15 + (i / rings) * 0.5}
        vectorEffect="non-scaling-stroke"
        style={
          animated
            ? { transformOrigin: '200px 200px', animation: `${i % 2 ? 'float-a' : 'float-b'} ${16 + i * 2}s ease-in-out infinite` }
            : undefined
        }
      />
    ))}
  </svg>
);

export default Contours;
