"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: "heart" | "star" | "dot" | "diamond";
}

const COLORS = ["#ff85a1", "#f4a261", "#c77dff", "#fff5e6", "#ff6b9d", "#ffd700"];

export default function PixelParticles({ count = 40 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  function createParticle(canvas: HTMLCanvasElement): Particle {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -Math.random() * 0.5 - 0.2,
      life: 0,
      maxLife: 180 + Math.random() * 120,
      size: Math.floor(Math.random() * 4 + 2),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      type: (["heart", "star", "dot", "diamond"] as const)[Math.floor(Math.random() * 4)],
    };
  }

  function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    // Pixel heart
    const s = size;
    for (let py = -s; py <= s; py++) {
      for (let px = -s; px <= s; px++) {
        const nx = px / s, ny = py / s;
        if ((nx * nx + (ny - 0.5) * (ny - 0.5)) * ((nx * nx + (ny - 0.5) * (ny - 0.5)) - 1) * ((nx * nx + (ny - 0.5) * (ny - 0.5)) - 1) < 0.3) {
          ctx.fillRect(px * 2, py * 2, 2, 2);
        }
      }
    }
    ctx.restore();
  }

  function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    const s = size * 2;
    ctx.fillRect(x - s / 2, y - 1, s, 2);
    ctx.fillRect(x - 1, y - s / 2, 2, s);
    ctx.fillRect(x - s / 3, y - s / 3, 3, 3);
    ctx.fillRect(x + s / 3 - 3, y - s / 3, 3, 3);
    ctx.fillRect(x - s / 3, y + s / 3 - 3, 3, 3);
    ctx.fillRect(x + s / 3 - 3, y + s / 3 - 3, 3, 3);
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

    particlesRef.current = Array.from({ length: count }, () => createParticle(canvas));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.003;

        if (p.life >= p.maxLife || p.y < -20) {
          particlesRef.current[i] = createParticle(canvas);
          return;
        }

        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.7;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.type === "dot") {
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size * 2, p.size * 2);
        } else if (p.type === "diamond") {
          const s = p.size;
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y) - s, s, s);
          ctx.fillRect(Math.floor(p.x) - s, Math.floor(p.y), s * 3, s);
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y) + s, s, s);
        } else if (p.type === "star") {
          drawStar(ctx, Math.floor(p.x), Math.floor(p.y), p.size);
        } else {
          drawHeart(ctx, Math.floor(p.x), Math.floor(p.y), p.size / 2);
        }
      });

      ctx.globalAlpha = 1;
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
