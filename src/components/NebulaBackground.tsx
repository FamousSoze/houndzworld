"use client";

import { useEffect, useRef } from "react";

/**
 * Slow drifting translucent cubes over layered red fog with one soft glowing core.
 * Plain canvas 2D, no libraries. Rules from the Design System:
 *  - pauses when the tab is hidden
 *  - one static frame for reduced motion and when "simple view" is off-limits to motion
 *  - fewer cubes and a lower render scale on phones
 *  - capped frame rate to save battery
 */

type Cube = {
  x: number; y: number; z: number; // position in world units
  vx: number; vy: number;
  rx: number; ry: number; rz: number;
  wx: number; wy: number; wz: number;
  size: number;
  alpha: number;
};

const FOV = 600;
const VERTS: [number, number, number][] = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
];
const FACES: number[][] = [
  [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4],
];

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function makeCubes(count: number): Cube[] {
  return Array.from({ length: count }, (_, i) => ({
    x: rand(-1.1, 1.1),
    y: rand(-0.7, 0.7),
    z: rand(0.2, 1.6),
    vx: rand(-0.012, 0.012),
    vy: rand(-0.008, 0.008),
    rx: rand(0, 6.28), ry: rand(0, 6.28), rz: rand(0, 6.28),
    wx: rand(-0.12, 0.12), wy: rand(-0.16, 0.16), wz: rand(-0.08, 0.08),
    size: i < 2 ? rand(0.16, 0.24) : rand(0.05, 0.12),
    alpha: rand(0.55, 1),
  }));
}

function rotate(v: [number, number, number], rx: number, ry: number, rz: number): [number, number, number] {
  let [x, y, z] = v;
  let c = Math.cos(rx), s = Math.sin(rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  c = Math.cos(ry); s = Math.sin(ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(rz); s = Math.sin(rz);
  [x, y] = [x * c - y * s, x * s + y * c];
  return [x, y, z];
}

export default function NebulaBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isPhone = window.matchMedia("(max-width: 760px)").matches;
    const scale = isPhone ? 0.5 : 0.7;
    const cubes = makeCubes(isPhone ? 4 : 7);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    let w = 0, h = 0, raf = 0, last = 0, t0 = performance.now();
    let running = false;

    const resize = () => {
      w = Math.max(320, Math.round(window.innerWidth * scale));
      h = Math.max(320, Math.round(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
    };

    const draw = (time: number, dt: number) => {
      const t = (time - t0) / 1000;
      // Base
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#0b0507";
      ctx.fillRect(0, 0, w, h);

      // Fog layers drifting slowly
      const fog: [number, number, number, string, number][] = [
        [0.3 + Math.sin(t * 0.05) * 0.06, 0.35 + Math.cos(t * 0.04) * 0.05, 0.55, "58,12,20", 0.9],
        [0.72 + Math.cos(t * 0.045) * 0.07, 0.4 + Math.sin(t * 0.05) * 0.06, 0.5, "122,20,34", 0.75],
        [0.5 + Math.sin(t * 0.03) * 0.08, 0.72 + Math.cos(t * 0.035) * 0.05, 0.6, "122,20,34", 0.6],
        [0.2 + Math.cos(t * 0.04) * 0.05, 0.78 + Math.sin(t * 0.045) * 0.04, 0.45, "58,12,20", 0.8],
      ];
      for (const [fx, fy, fr, rgb, a] of fog) {
        const g = ctx.createRadialGradient(fx * w, fy * h, 0, fx * w, fy * h, fr * Math.max(w, h));
        g.addColorStop(0, `rgba(${rgb},${a})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Glowing core
      ctx.globalCompositeOperation = "lighter";
      const pulse = 1 + Math.sin(t * 0.35) * 0.06;
      const cx = (0.46 + Math.sin(t * 0.02) * 0.02) * w;
      const cy = (0.52 + Math.cos(t * 0.025) * 0.02) * h;
      const cr = 0.34 * Math.max(w, h) * pulse;
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
      core.addColorStop(0, "rgba(242,184,190,0.55)");
      core.addColorStop(0.25, "rgba(232,80,106,0.35)");
      core.addColorStop(0.6, "rgba(184,40,58,0.16)");
      core.addColorStop(1, "rgba(184,40,58,0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      // Cubes, far to near
      for (const c of cubes) {
        c.x += c.vx * dt; c.y += c.vy * dt;
        c.rx += c.wx * dt; c.ry += c.wy * dt; c.rz += c.wz * dt;
        if (c.x > 1.4) c.x = -1.4;
        if (c.x < -1.4) c.x = 1.4;
        if (c.y > 0.95) c.y = -0.95;
        if (c.y < -0.95) c.y = 0.95;
      }
      const order = [...cubes].sort((a, b) => b.z - a.z);
      const unit = Math.min(w, h) * 0.9;
      for (const c of order) {
        const pts = VERTS.map((v) => {
          const r = rotate(v, c.rx, c.ry, c.rz);
          const wx = c.x + r[0] * c.size, wy = c.y + r[1] * c.size, wz = c.z + r[2] * c.size;
          const k = FOV / (FOV + wz * 600);
          return { x: w / 2 + wx * unit * k * 1.4, y: h / 2 + wy * unit * k * 1.4, z: wz };
        });
        const faces = FACES.map((f) => {
          const z = f.reduce((s, i) => s + pts[i].z, 0) / 4;
          const a = pts[f[0]], b = pts[f[1]], d = pts[f[3]];
          // 2D light term from face orientation
          const nx = (b.y - a.y) * (d.z - a.z) - (b.z - a.z) * (d.y - a.y);
          const ny = (b.z - a.z) * (d.x - a.x) - (b.x - a.x) * (d.z - a.z);
          const light = 0.5 + 0.5 * Math.max(-1, Math.min(1, (nx * -0.4 + ny * -0.8) / (Math.abs(nx) + Math.abs(ny) + 1e-6)));
          return { f, z, light };
        }).sort((p, q) => q.z - p.z);
        const depthFade = 1 - Math.min(0.55, Math.max(0, (c.z - 0.2) / 2.6));
        for (const { f, light } of faces) {
          ctx.beginPath();
          ctx.moveTo(pts[f[0]].x, pts[f[0]].y);
          for (let i = 1; i < 4; i++) ctx.lineTo(pts[f[i]].x, pts[f[i]].y);
          ctx.closePath();
          const a = (0.1 + light * 0.3) * c.alpha * depthFade;
          ctx.fillStyle = `rgba(${Math.round(120 + light * 90)},${Math.round(20 + light * 50)},${Math.round(34 + light * 60)},${a})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(242,184,190,${0.16 * depthFade * c.alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 33) return; // about 30 fps
      const dt = Math.min(0.1, (time - (last || time)) / 1000);
      last = time;
      draw(time, dt);
    };

    const shouldAnimate = () =>
      !reduced.matches && root.dataset.simple !== "true" && !document.hidden;

    const sync = () => {
      const animate = shouldAnimate();
      if (animate && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!animate && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (!animate && root.dataset.simple !== "true") {
        // Reduced motion: keep one calm static frame.
        draw(performance.now(), 0);
      }
    };

    resize();
    draw(performance.now(), 0);
    sync();

    const onResize = () => {
      resize();
      draw(performance.now(), 0);
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-simple"] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="nebula" aria-hidden="true" />;
}
