"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  shooting?: boolean;
  sx?: number;
  sy?: number;
  sLife?: number;
  sMaxLife?: number;
}

export default function StarField({ density = 150, shooting = true }: { density?: number; shooting?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const frameRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      starsRef.current = Array.from({ length: density }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() < 0.8 ? 1 : 2,
        opacity: Math.random() * 0.6 + 0.4,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const shootingStars: Star[] = [];

    const animate = () => {
      timeRef.current += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw regular stars
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(timeRef.current * star.twinkleSpeed + star.twinkleOffset);
        const alpha = star.opacity * (0.7 + 0.3 * twinkle);
        ctx.fillStyle = `rgba(255, 245, 230, ${alpha})`;
        ctx.fillRect(Math.floor(star.x), Math.floor(star.y), star.size, star.size);

        // Occasional cross-sparkle for bigger stars
        if (star.size === 2 && twinkle > 0.8) {
          ctx.fillStyle = `rgba(255, 245, 230, ${alpha * 0.5})`;
          ctx.fillRect(Math.floor(star.x) - 1, Math.floor(star.y) + 1, 4, 1);
          ctx.fillRect(Math.floor(star.x) + 1, Math.floor(star.y) - 1, 1, 4);
        }
      });

      // Shooting stars
      if (shooting && Math.random() < 0.003 && shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * canvas.width * 0.7 + canvas.width * 0.3,
          y: Math.random() * canvas.height * 0.4,
          size: 2,
          opacity: 1,
          twinkleSpeed: 0,
          twinkleOffset: 0,
          shooting: true,
          sLife: 0,
          sMaxLife: 60 + Math.random() * 40,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.sLife = (s.sLife || 0) + 1;
        const progress = (s.sLife || 0) / (s.sMaxLife || 80);
        const alpha = Math.sin(progress * Math.PI) * 0.9;
        const tailLen = progress * 120;

        const gradient = ctx.createLinearGradient(
          s.x, s.y,
          s.x + tailLen, s.y - tailLen
        );
        gradient.addColorStop(0, `rgba(255, 245, 230, 0)`);
        gradient.addColorStop(1, `rgba(255, 245, 230, ${alpha})`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + tailLen, s.y - tailLen);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 220, 180, ${alpha})`;
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), 2, 2);

        s.x -= 2.5;
        s.y += 2.5;

        if ((s.sLife || 0) >= (s.sMaxLife || 80)) {
          shootingStars.splice(i, 1);
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [density, shooting]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
