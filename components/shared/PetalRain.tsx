"use client";

import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  size: number;
  color: string;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
}

const PETAL_COLORS = ["#ff85a1", "#ffb3c6", "#ff6b9d", "#ffd6e0", "#ff4d7e", "#ffc8dd", "#f4a261"];

export default function PetalRain({ active = true, intensity = 30 }: { active?: boolean; intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const frameRef = useRef<number>(0);
  const timeRef = useRef(0);

  function newPetal(canvas: HTMLCanvasElement, fromTop = true): Petal {
    return {
      x: Math.random() * canvas.width,
      y: fromTop ? -20 : Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: Math.random() * 1.5 + 0.8,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 3,
      size: Math.floor(Math.random() * 3 + 2),
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      opacity: Math.random() * 0.5 + 0.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.05 + 0.02,
    };
  }

  function drawPixelPetal(ctx: CanvasRenderingContext2D, p: Petal) {
    ctx.save();
    ctx.translate(Math.floor(p.x), Math.floor(p.y));
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;

    const s = p.size;
    // Pixel petal shape
    ctx.fillRect(-s, 0, s, s);
    ctx.fillRect(0, -s, s, s);
    ctx.fillRect(-s / 2, -s / 2, s, s);

    // Lighter center
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillRect(0, 0, s / 2, s / 2);

    ctx.restore();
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

    petalsRef.current = Array.from({ length: intensity }, () => newPetal(canvas, false));

    const animate = () => {
      timeRef.current++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (active && Math.random() < 0.3 && petalsRef.current.length < intensity * 2) {
        petalsRef.current.push(newPetal(canvas, true));
      }

      for (let i = petalsRef.current.length - 1; i >= 0; i--) {
        const p = petalsRef.current[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.8;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        if (p.y > canvas.height + 20) {
          if (active) {
            petalsRef.current[i] = newPetal(canvas, true);
          } else {
            petalsRef.current.splice(i, 1);
          }
          continue;
        }

        drawPixelPetal(ctx, p);
      }

      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
