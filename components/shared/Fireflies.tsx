"use client";

import { useEffect, useRef } from "react";

interface Firefly {
  x: number;
  y: number;
  tx: number;
  ty: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  speed: number;
}

export default function Fireflies({ count = 25, greenish = false }: { count?: number; greenish?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const firefliesRef = useRef<Firefly[]>([]);
  const frameRef = useRef<number>(0);
  const timeRef = useRef(0);

  function newFirefly(canvas: HTMLCanvasElement): Firefly {
    const hue = greenish
      ? 80 + Math.random() * 60
      : 40 + Math.random() * 60;
    return {
      x: Math.random() * canvas.width,
      y: canvas.height * 0.5 + Math.random() * canvas.height * 0.5,
      tx: (Math.random() - 0.5) * 120,
      ty: -(Math.random() * 80 + 20),
      life: 0,
      maxLife: 120 + Math.random() * 180,
      size: Math.random() < 0.3 ? 3 : 2,
      hue,
      speed: 0.5 + Math.random() * 0.5,
    };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    firefliesRef.current = Array.from({ length: count }, () => {
      const f = newFirefly(canvas);
      f.life = Math.random() * f.maxLife;
      return f;
    });

    const animate = () => {
      timeRef.current++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      firefliesRef.current.forEach((f, i) => {
        f.life += f.speed;
        if (f.life >= f.maxLife) {
          firefliesRef.current[i] = newFirefly(canvas);
          return;
        }

        const progress = f.life / f.maxLife;
        const alpha = Math.sin(progress * Math.PI);
        const flicker = 0.7 + 0.3 * Math.sin(timeRef.current * 0.15 + i * 1.7);

        const cx = f.x + f.tx * progress;
        const cy = f.y + f.ty * progress;

        // Glow
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, f.size * 6);
        grad.addColorStop(0, `hsla(${f.hue}, 90%, 80%, ${alpha * flicker * 0.6})`);
        grad.addColorStop(1, `hsla(${f.hue}, 90%, 60%, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(cx - f.size * 6, cy - f.size * 6, f.size * 12, f.size * 12);

        // Core pixel
        ctx.fillStyle = `hsla(${f.hue}, 100%, 90%, ${alpha * flicker})`;
        ctx.fillRect(Math.floor(cx), Math.floor(cy), f.size, f.size);

        // Trail dots
        if (progress > 0.1) {
          for (let t = 1; t <= 3; t++) {
            const tp = Math.max(0, progress - t * 0.04);
            const tx2 = f.x + f.tx * tp;
            const ty2 = f.y + f.ty * tp;
            ctx.fillStyle = `hsla(${f.hue}, 80%, 70%, ${alpha * 0.2 / t})`;
            ctx.fillRect(Math.floor(tx2), Math.floor(ty2), f.size, f.size);
          }
        }
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [count, greenish]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
