"use client";

import { useEffect, useRef } from "react";

const COLORS = ["6, 182, 212", "139, 92, 246"];

/** Drifting, linked dots behind the hero. Pauses off screen; still when motion is reduced. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let dots: { x: number; y: number; vx: number; vy: number; r: number; c: string }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((a, i) => {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        ctx.fillStyle = `rgba(${a.c}, 0.55)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        for (const b of dots.slice(i + 1)) {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 140) continue;
          ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - d / 140) * 0.25})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
    };
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };

    const size = new ResizeObserver(() => {
      if (canvas.offsetWidth === w && canvas.offsetHeight === h) return;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = Array.from({ length: Math.min(70, Math.floor((w * h) / 14000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.6,
        c: COLORS[Math.random() > 0.5 ? 0 : 1],
      }));
      draw();
    });
    const visible = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) loop();
    });
    size.observe(canvas);
    visible.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visible.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />;
}
