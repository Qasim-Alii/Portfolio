"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

const PAPER = "237,237,232";
const SIGNAL = "198,244,50";

function gauss() {
  let u = 0;
  let v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * "Embedding space": clusters of points slowly rotating in 3D. The cursor is a
 * query vector — its top-k nearest neighbours light up and connect to it,
 * which is literally how retrieval in a RAG system works.
 *
 * Performance: 2D canvas, DPR capped at 1.5, ~80–160 points, rendering stops
 * when off-screen or the tab is hidden, a single static frame for
 * reduced-motion users, and no pointer tracking on touch devices.
 */
export function EmbeddingField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 80 : 160;
    const K = small ? 4 : 6;
    const CLUSTERS = 7;

    const centers = Array.from({ length: CLUSTERS }, () => ({
      x: (Math.random() * 2 - 1) * 0.85,
      y: (Math.random() * 2 - 1) * 0.55,
      z: (Math.random() * 2 - 1) * 0.85,
    }));
    const points = Array.from({ length: N }, (_, i) => {
      const c = centers[i % CLUSTERS];
      return { x: c.x + gauss() * 0.15, y: c.y + gauss() * 0.11, z: c.z + gauss() * 0.15 };
    });

    const sx = new Float32Array(N);
    const sy = new Float32Array(N);
    const sd = new Float32Array(N);
    const nn = new Int32Array(K);
    const nd = new Float32Array(K);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const font = `10px ${getComputedStyle(canvas).fontFamily}`;
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let scale = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = small ? w * 0.5 : w * 0.68;
      cy = small ? h * 0.36 : h * 0.42;
      scale = small ? Math.min(w, h) * 0.62 : Math.min(w * 0.32, h * 0.62);
    };
    resize();

    const query = { x: cx, y: cy };
    const target = { x: cx, y: cy };
    let pointerActive = false;
    const startTime = performance.now();

    const draw = (now: number) => {
      const time = (now - startTime) / 1000;
      const alpha = reduce ? 1 : Math.min(1, time / 1.6);
      const angle = time * 0.06;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      if (!pointerActive) {
        target.x = cx + Math.cos(time * 0.37) * scale * 0.7;
        target.y = cy + Math.sin(time * 0.53) * scale * 0.42;
      }
      query.x += (target.x - query.x) * 0.08;
      query.y += (target.y - query.y) * 0.08;

      for (let i = 0; i < N; i++) {
        const p = points[i];
        const rx = p.x * cos - p.z * sin;
        const rz = p.x * sin + p.z * cos;
        const persp = 2.4 / (2.4 + rz);
        sx[i] = cx + rx * scale * persp;
        sy[i] = cy + p.y * scale * persp;
        sd[i] = persp;
      }

      // k-nearest neighbours in screen space (insertion into a sorted top-k).
      nd.fill(Infinity);
      nn.fill(-1);
      for (let i = 0; i < N; i++) {
        const dx = sx[i] - query.x;
        const dy = sy[i] - query.y;
        const d = dx * dx + dy * dy;
        if (d < nd[K - 1]) {
          let j = K - 1;
          while (j > 0 && nd[j - 1] > d) {
            nd[j] = nd[j - 1];
            nn[j] = nn[j - 1];
            j--;
          }
          nd[j] = d;
          nn[j] = i;
        }
      }

      ctx.clearRect(0, 0, w, h);

      // Points
      ctx.fillStyle = `rgb(${PAPER})`;
      for (let i = 0; i < N; i++) {
        const s = sd[i];
        ctx.globalAlpha = Math.max(0.06, Math.min(0.55, (s - 0.62) * 0.95)) * alpha;
        const size = 0.8 + s * 1.1;
        ctx.fillRect(sx[i] - size / 2, sy[i] - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      // Retrieval lines
      ctx.lineWidth = 1;
      for (let k = K - 1; k >= 0; k--) {
        const i = nn[k];
        if (i < 0) continue;
        const a = (1 - k / (K + 1)) * alpha;
        ctx.strokeStyle = `rgba(${SIGNAL},${a * 0.55})`;
        ctx.beginPath();
        ctx.moveTo(query.x, query.y);
        ctx.lineTo(sx[i], sy[i]);
        ctx.stroke();
        ctx.fillStyle = `rgba(${SIGNAL},${a})`;
        ctx.fillRect(sx[i] - 2, sy[i] - 2, 4, 4);
      }

      // Query marker
      ctx.strokeStyle = `rgba(${SIGNAL},${alpha})`;
      ctx.beginPath();
      ctx.arc(query.x, query.y, 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(query.x - 11, query.y);
      ctx.lineTo(query.x - 8, query.y);
      ctx.moveTo(query.x + 8, query.y);
      ctx.lineTo(query.x + 11, query.y);
      ctx.moveTo(query.x, query.y - 11);
      ctx.lineTo(query.x, query.y - 8);
      ctx.moveTo(query.x, query.y + 8);
      ctx.lineTo(query.x, query.y + 11);
      ctx.stroke();

      if (!small) {
        ctx.font = font;
        ctx.fillStyle = `rgba(${PAPER},${0.5 * alpha})`;
        ctx.fillText(`query · top-${K}`, query.x + 14, query.y - 12);
        const top = nn[0];
        if (top >= 0) {
          const sim = Math.max(0, 1 - Math.sqrt(nd[0]) / (scale * 0.8));
          ctx.fillStyle = `rgba(${SIGNAL},${0.85 * alpha})`;
          ctx.fillText(`cos ${(0.7 + sim * 0.29).toFixed(2)}`, sx[top] + 8, sy[top] + 3);
        }
      }
    };

    let running = false;
    let visible = true;
    let raf = 0;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pointerActive = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (pointerActive) {
        target.x = x;
        target.y = y;
      }
    };
    const onLeave = () => {
      pointerActive = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now() + (reduce ? 6000 : 0));
    });
    ro.observe(canvas);

    if (reduce) draw(startTime + 6000);
    else start();

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("block h-full w-full font-mono", className)}
    />
  );
}
