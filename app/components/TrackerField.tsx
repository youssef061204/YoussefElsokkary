"use client";
import { useEffect, useRef } from "react";

/**
 * The hero background: a small tracking scene. Agents drift like players, keep a trail,
 * and get detection brackets with track IDs. The visitor's cursor is tracked too: its real
 * velocity is measured, a constant-velocity forecast is drawn ahead of it, and the nearest
 * agents are linked to it. Clicking sends a pulse through the field.
 */
type Agent = { x: number; y: number; vx: number; vy: number; id: number; team: number; trail: [number, number][]; seed: number; locked: boolean };

const TEAM = ["rgba(204,184,154,", "rgba(162,197,215,", "rgba(197,214,143,"];

export function TrackerField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1;
    let agents: Agent[] = [];
    const pointer = { x: -1, y: -1, active: false, vx: 0, vy: 0, lastX: 0, lastY: 0, lastT: 0, trail: [] as [number, number][] };
    const pulses: { x: number; y: number; r: number }[] = [];
    let visible = true;
    let raf = 0;
    let t = 0;

    const init = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(52, Math.max(22, (W * H) / 26000)));
      agents = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
        id: 3 + i * 7 % 97, team: i % 3 === 2 ? 2 : i % 2, trail: [], seed: Math.random() * 1000, locked: i % 4 === 0,
      }));
    };

    const step = () => {
      t += 1;
      for (const a of agents) {
        // smooth wandering heading, like a player drifting into space
        const ang = Math.sin(t * 0.004 + a.seed) * Math.PI + Math.cos(t * 0.0023 + a.seed * 1.7) * 1.4;
        a.vx += Math.cos(ang) * 0.018;
        a.vy += Math.sin(ang) * 0.018;
        if (pointer.active) {
          const dx = a.x - pointer.x, dy = a.y - pointer.y, d = Math.hypot(dx, dy);
          if (d < 150 && d > 0.1) { const f = (150 - d) / 150; a.vx += (dx / d) * f * 0.35; a.vy += (dy / d) * f * 0.35; }
        }
        for (const p of pulses) {
          const dx = a.x - p.x, dy = a.y - p.y, d = Math.hypot(dx, dy);
          if (Math.abs(d - p.r) < 24 && d > 0.1) { a.vx += (dx / d) * 0.9; a.vy += (dy / d) * 0.9; }
        }
        const sp = Math.hypot(a.vx, a.vy);
        const max = 1.6;
        if (sp > max) { a.vx *= max / sp; a.vy *= max / sp; }
        a.vx *= 0.985; a.vy *= 0.985;
        a.x += a.vx; a.y += a.vy;
        if (a.x < -20) a.x = W + 20; if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20; if (a.y > H + 20) a.y = -20;
        const tail = a.trail[a.trail.length - 1];
        if (tail && (Math.abs(tail[0] - a.x) > 60 || Math.abs(tail[1] - a.y) > 60)) a.trail = []; // wrapped around an edge
        if (t % 3 === 0) {
          const prev = a.trail[a.trail.length - 1];
          if (prev && (Math.abs(prev[0] - a.x) > 60 || Math.abs(prev[1] - a.y) > 60)) a.trail = [];
          a.trail.push([a.x, a.y]);
          if (a.trail.length > 16) a.trail.shift();
        }
      }
      for (const p of pulses) p.r += 9;
      while (pulses.length && pulses[0].r > Math.max(W, H)) pulses.shift();
    };

    const bracket = (x: number, y: number, s: number, col: string) => {
      const c = s * 0.38;
      g.strokeStyle = col; g.lineWidth = 1;
      g.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const cx = x + sx * s, cy = y + sy * s;
        g.moveTo(cx, cy - sy * c); g.lineTo(cx, cy); g.lineTo(cx - sx * c, cy);
      }
      g.stroke();
    };

    const draw = () => {
      g.clearRect(0, 0, W, H);
      // faint pitch-like grid with tick crosses
      g.strokeStyle = "rgba(235,236,231,0.035)"; g.lineWidth = 1;
      for (let x = 60; x < W; x += 120) for (let y = 60; y < H; y += 120) { g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 4, y); g.moveTo(x, y - 4); g.lineTo(x, y + 4); g.stroke(); }
      for (const p of pulses) { g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.strokeStyle = `rgba(204,184,154,${Math.max(0, 0.35 - p.r / 1400)})`; g.stroke(); }
      g.font = "10px Consolas, 'Courier New', monospace";
      for (const a of agents) {
        const col = TEAM[a.team];
        if (a.trail.length > 1) {
          g.beginPath();
          a.trail.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
          g.lineTo(a.x, a.y);
          g.strokeStyle = col + "0.22)"; g.lineWidth = 1.2; g.stroke();
        }
        g.beginPath(); g.arc(a.x, a.y, 2.6, 0, Math.PI * 2); g.fillStyle = col + "0.85)"; g.fill();
        if (a.locked) {
          bracket(a.x, a.y, 11, col + "0.55)");
          g.fillStyle = col + "0.6)";
          g.fillText(`T${String(a.id).padStart(2, "0")}`, a.x + 14, a.y - 8);
        }
      }
      if (pointer.active) {
        const near = agents.map((a) => ({ a, d: Math.hypot(a.x - pointer.x, a.y - pointer.y) })).sort((p, q) => p.d - q.d).slice(0, 3);
        for (const { a, d } of near) {
          g.strokeStyle = "rgba(235,236,231,0.18)"; g.setLineDash([3, 4]);
          g.beginPath(); g.moveTo(pointer.x, pointer.y); g.lineTo(a.x, a.y); g.stroke(); g.setLineDash([]);
          g.fillStyle = "rgba(235,236,231,0.4)";
          g.fillText(`${Math.round(d)}px`, (pointer.x + a.x) / 2 + 4, (pointer.y + a.y) / 2);
        }
        if (pointer.trail.length > 1) {
          g.beginPath(); pointer.trail.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
          g.strokeStyle = "rgba(204,184,154,0.45)"; g.lineWidth = 1.5; g.stroke();
        }
        // constant-velocity forecast, 0.6 s ahead
        const fx = pointer.x + pointer.vx * 0.6, fy = pointer.y + pointer.vy * 0.6;
        g.setLineDash([2, 5]); g.strokeStyle = "rgba(204,184,154,0.6)";
        g.beginPath(); g.moveTo(pointer.x, pointer.y); g.lineTo(fx, fy); g.stroke(); g.setLineDash([]);
        g.beginPath(); g.arc(fx, fy, 10 + Math.hypot(pointer.vx, pointer.vy) * 0.03, 0, Math.PI * 2); g.strokeStyle = "rgba(204,184,154,0.35)"; g.stroke();
        bracket(pointer.x, pointer.y, 18, "rgba(204,184,154,0.95)");
        const sp = Math.hypot(pointer.vx, pointer.vy);
        g.fillStyle = "rgba(204,184,154,0.95)";
        g.fillText(`YOU  x ${(pointer.x / W).toFixed(2)}  y ${(pointer.y / H).toFixed(2)}`, pointer.x + 24, pointer.y - 12);
        g.fillStyle = "rgba(235,236,231,0.55)";
        g.fillText(`v ${Math.round(sp)} px/s  ·  forecast +0.6 s`, pointer.x + 24, pointer.y + 2);
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      step();
      draw();
    };

    const move = (x: number, y: number) => {
      const now = performance.now();
      if (pointer.active && now > pointer.lastT) {
        const dt = (now - pointer.lastT) / 1000;
        if (dt > 0 && dt < 0.2) {
          pointer.vx = pointer.vx * 0.7 + ((x - pointer.lastX) / dt) * 0.3;
          pointer.vy = pointer.vy * 0.7 + ((y - pointer.lastY) / dt) * 0.3;
        }
      }
      pointer.x = x; pointer.y = y; pointer.lastX = x; pointer.lastY = y; pointer.lastT = now; pointer.active = true;
      pointer.trail.push([x, y]); if (pointer.trail.length > 24) pointer.trail.shift();
    };
    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); };
    const onLeave = () => { pointer.active = false; pointer.trail = []; };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const r = canvas.getBoundingClientRect();
      pulses.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 4 });
    };
    // the reticle decays to rest when the pointer stops
    const decay = setInterval(() => { if (performance.now() - pointer.lastT > 120) { pointer.vx *= 0.6; pointer.vy *= 0.6; } }, 60);

    init();
    if (reduce) { for (let k = 0; k < 120; k++) step(); draw(); }
    else loop();
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { init(); if (reduce) draw(); });
    ro.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf); clearInterval(decay); io.disconnect(); ro.disconnect();
      host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerleave", onLeave); host.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={ref} className="tracker-field" aria-hidden="true" />;
}
