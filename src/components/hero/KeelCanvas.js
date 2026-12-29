import React, { useEffect, useRef } from 'react';

/**
 * KeelCanvas — a procedurally generated ship-hull wireframe ("lines plan")
 * rendered in 3D with a 2D canvas. Stations (ribs) and stringers form an
 * engineering mesh; the keel line glows; data pulses travel along the
 * structure and a sonar ring pings underneath.
 *
 * - Assembles from a scattered point cloud on first render.
 * - Mouse-responsive parallax (fine pointers only), scroll-driven tilt.
 * - Pauses outside the viewport / in hidden tabs.
 * - Renders a single static frame under prefers-reduced-motion.
 */

const NS = 26; // stations along the hull
const NP = 15; // points per station (port deck → keel → starboard deck)
const L = 1.65; // half length
const B = 0.46; // half beam
const D = 0.58; // depth

const COLOR_LINE = [134, 162, 255];
const COLOR_KEEL = [255, 181, 71];

function buildHull() {
  const pts = [];
  for (let i = 0; i < NS; i++) {
    const s = -1 + (2 * i) / (NS - 1);
    const sharp = s > 0 ? 1.7 : 3.4; // fine bow, full stern
    const hb = B * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), sharp)), 0.55) + 0.012;
    const depth = D * (0.35 + 0.65 * Math.pow(Math.max(0, 1 - s * s), 0.35));
    const deck = 0.1 + 0.2 * s * s + (s > 0 ? 0.08 * s * s * s : 0);
    for (let j = 0; j < NP; j++) {
      const t = -1 + (2 * j) / (NP - 1);
      const th = (t * Math.PI) / 2;
      const x = hb * Math.sin(th);
      const y = deck - depth * Math.pow(Math.cos(th), 1.25);
      pts.push({
        x, y, z: s * L,
        // scattered start position for the assembly animation
        sx: (Math.random() - 0.5) * 6,
        sy: (Math.random() - 0.5) * 4,
        sz: (Math.random() - 0.5) * 6,
        delay: Math.abs(t) * 0.45 + Math.random() * 0.25 + (1 - Math.abs(s)) * 0.1,
        pulse: Math.random() < 0.05 ? Math.random() * Math.PI * 2 : -1,
      });
    }
  }
  return pts;
}

const easeOutExpo = x => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

export default function KeelCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const hull = buildHull();
    const proj = new Float32Array(hull.length * 3); // x, y, depth

    const pulses = Array.from({ length: 7 }, (_, k) => ({
      j: k === 0 ? (NP - 1) / 2 : Math.floor(Math.random() * NP),
      u: Math.random(),
      speed: 0.05 + Math.random() * 0.06,
    }));

    let w = 0, h = 0, dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    const start = performance.now();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(performance.now());
    };

    const project = (x, y, z, yaw, pitch, cx, cy, f) => {
      // yaw around Y, then pitch around X
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      let X = x * cyw - z * syw;
      let Z = x * syw + z * cyw;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const Y = y * cp - Z * sp;
      Z = y * sp + Z * cp;
      const dist = 4.4;
      const k = f / (dist + Z);
      return [cx + X * k, cy - Y * k, Z];
    };

    function draw(now) {
      const time = reduced ? 30 : (now - start) / 1000;
      const assemble = reduced ? 1 : Math.min(1, time / 2.4);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const scrollT = Math.min(1, window.scrollY / Math.max(1, h));

      const wide = w >= 1024;
      const cx = wide ? w * 0.74 : w * 0.56;
      const cy = wide ? h * 0.47 : h * 0.24;
      const f = (wide ? Math.min(w * 0.5, h * 1.05) : Math.min(w * 1.15, h * 0.62)) * 0.98;
      // mostly side-on so the hull reads as a ship, slowly swinging
      const yaw = -1.18 + Math.sin(time * 0.11) * 0.32 + mouse.x * 0.35 + scrollT * 0.45;
      const pitch = 0.24 + Math.sin(time * 0.17) * 0.05 + mouse.y * 0.16 + scrollT * 0.3;

      ctx.clearRect(0, 0, w, h);

      // --- project points (with assembly interpolation)
      for (let i = 0; i < hull.length; i++) {
        const p = hull[i];
        const a = easeOutExpo(Math.max(0, Math.min(1, (assemble - p.delay * 0.5) / 0.55)));
        const x = p.sx + (p.x - p.sx) * a;
        const y = p.sy + (p.y - p.sy) * a;
        const z = p.sz + (p.z - p.sz) * a;
        const r = project(x, y, z, yaw, pitch, cx, cy, f);
        proj[i * 3] = r[0];
        proj[i * 3 + 1] = r[1];
        proj[i * 3 + 2] = r[2];
      }

      const depthAlpha = z => Math.max(0.06, Math.min(1, 0.85 - z * 0.38));

      // --- sonar rings under the keel
      for (let k = 0; k < 2; k++) {
        const phase = ((time * 0.16 + k * 0.5) % 1);
        const radius = 0.4 + phase * 2.4;
        const alpha = (1 - phase) * 0.22 * assemble;
        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const ang = (a / 64) * Math.PI * 2;
          const r = project(Math.cos(ang) * radius * 0.6, -D - 0.12, Math.sin(ang) * radius, yaw, pitch, cx, cy, f);
          a === 0 ? ctx.moveTo(r[0], r[1]) : ctx.lineTo(r[0], r[1]);
        }
        ctx.strokeStyle = `rgba(${COLOR_LINE.join(',')},${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // --- mesh segments, batched into depth buckets
      const buckets = [[], [], [], []];
      const pushSeg = (a, b) => {
        const z = (proj[a * 3 + 2] + proj[b * 3 + 2]) / 2;
        const al = depthAlpha(z);
        buckets[Math.min(3, Math.floor(al * 4))].push(a, b);
      };
      for (let i = 0; i < NS; i++) {
        for (let j = 0; j < NP; j++) {
          const idx = i * NP + j;
          if (j < NP - 1) pushSeg(idx, idx + 1); // rib
          if (i < NS - 1 && j !== (NP - 1) / 2) pushSeg(idx, idx + NP); // stringer
        }
      }
      // deck edges closing the stern
      for (let b = 0; b < 4; b++) {
        const segs = buckets[b];
        if (!segs.length) continue;
        ctx.beginPath();
        for (let s = 0; s < segs.length; s += 2) {
          ctx.moveTo(proj[segs[s] * 3], proj[segs[s] * 3 + 1]);
          ctx.lineTo(proj[segs[s + 1] * 3], proj[segs[s + 1] * 3 + 1]);
        }
        ctx.strokeStyle = `rgba(${COLOR_LINE.join(',')},${(0.08 + b * 0.09) * (0.4 + assemble * 0.6)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // --- keel line (glow + core)
      const kj = (NP - 1) / 2;
      const keelPath = () => {
        ctx.beginPath();
        for (let i = 0; i < NS; i++) {
          const idx = (i * NP + kj) * 3;
          i === 0 ? ctx.moveTo(proj[idx], proj[idx + 1]) : ctx.lineTo(proj[idx], proj[idx + 1]);
        }
      };
      keelPath();
      ctx.strokeStyle = `rgba(${COLOR_KEEL.join(',')},${0.16 * assemble})`;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.stroke();
      keelPath();
      ctx.strokeStyle = `rgba(${COLOR_KEEL.join(',')},${0.9 * assemble})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // --- nodes
      for (let i = 0; i < hull.length; i++) {
        const z = proj[i * 3 + 2];
        const al = depthAlpha(z);
        const p = hull[i];
        let size = 0.6 + al * 1.3;
        let color = COLOR_LINE;
        let alpha = al * 0.9;
        if (p.pulse >= 0) {
          const pv = 0.5 + 0.5 * Math.sin(time * 2.2 + p.pulse);
          size += pv * 2.2;
          color = COLOR_KEEL;
          alpha = 0.35 + pv * 0.65 * al;
          ctx.fillStyle = `rgba(${color.join(',')},${alpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(proj[i * 3], proj[i * 3 + 1], size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${color.join(',')},${alpha})`;
        ctx.fillRect(proj[i * 3] - size / 2, proj[i * 3 + 1] - size / 2, size, size);
      }

      // --- data pulses travelling stern → bow along stringers
      if (assemble > 0.85) {
        for (const pu of pulses) {
          if (!reduced) pu.u += pu.speed / 60;
          if (pu.u > 1) {
            pu.u = 0;
            pu.j = Math.random() < 0.3 ? kj : Math.floor(Math.random() * NP);
          }
          const fi = pu.u * (NS - 1);
          const i0 = Math.floor(fi);
          const i1 = Math.min(NS - 1, i0 + 1);
          const tt = fi - i0;
          const a = (i0 * NP + pu.j) * 3;
          const b = (i1 * NP + pu.j) * 3;
          const x = proj[a] + (proj[b] - proj[a]) * tt;
          const y = proj[a + 1] + (proj[b + 1] - proj[a + 1]) * tt;
          const c = pu.j === kj ? COLOR_KEEL : [210, 222, 255];
          const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
          g.addColorStop(0, `rgba(${c.join(',')},0.9)`);
          g.addColorStop(1, `rgba(${c.join(',')},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const loop = now => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? play() : pause();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? pause() : play());
    const onMove = e => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener('visibilitychange', onVis);
    if (fine && !reduced) window.addEventListener('pointermove', onMove, { passive: true });

    resize();
    play();

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
