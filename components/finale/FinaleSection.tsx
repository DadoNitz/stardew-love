"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import StarField from "@/components/shared/StarField";

// ============================================================
// PERSONALIZE AQUI: Mensagem final e nomes do casal
// ============================================================
const FINAL_MESSAGE = {
  // Coloque os nomes aqui ↓
  names: "Você & Eu",
  tagline: "Para sempre e além das estrelas",
  // Mensagem final ↓
  message: `Enquanto as estrelas continuarem brilhando,
enquanto as flores continuarem florescendo,
enquanto o mundo continuar girando...

Eu vou continuar te amando.

Feliz Dia dos Namorados, meu amor. ♥`,
  date: "12 de Junho",
};
// ============================================================

function AuroraBorealis() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    };
    resize();
    window.addEventListener("resize", resize);

    const AURORA_COLORS = [
      [45, 158, 126, 0.3],
      [74, 144, 217, 0.25],
      [199, 125, 255, 0.2],
      [255, 133, 161, 0.15],
    ];

    const animate = () => {
      timeRef.current += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      AURORA_COLORS.forEach((color, ci) => {
        const wave = Math.sin(timeRef.current + ci * 1.2) * 0.3 + 0.7;
        const yBase = canvas.height * (0.05 + ci * 0.06);
        const amplitude = canvas.height * 0.12;

        ctx.beginPath();
        ctx.moveTo(0, yBase);

        for (let x = 0; x <= canvas.width; x += 8) {
          const y = yBase + Math.sin(x * 0.005 + timeRef.current * 0.8 + ci) * amplitude * wave
            + Math.sin(x * 0.01 + timeRef.current * 1.2 + ci * 2) * amplitude * 0.5 * wave;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, 0, 0, yBase + amplitude);
        grad.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3] * wave})`);
        grad.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

function PixelMountain() {
  return (
    <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
      <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-64 md:h-80">
        {/* Far mountains */}
        <polygon points="0,400 150,100 300,400" fill="#0d1a2e" />
        <polygon points="200,400 450,60 700,400" fill="#1a2a3e" />
        <polygon points="500,400 750,80 1000,400" fill="#0d1a2e" />
        <polygon points="800,400 1050,110 1200,400" fill="#1a2a3e" />
        {/* Snow caps */}
        <polygon points="150,100 120,160 180,160" fill="rgba(255,245,230,0.7)" />
        <polygon points="450,60 415,130 485,130" fill="rgba(255,245,230,0.75)" />
        <polygon points="750,80 715,150 785,150" fill="rgba(255,245,230,0.7)" />
        <polygon points="1050,110 1015,180 1085,180" fill="rgba(255,245,230,0.65)" />

        {/* Mid mountains */}
        <polygon points="0,400 100,200 250,400" fill="#1a3040" />
        <polygon points="300,400 520,140 740,400" fill="#1a3040" />
        <polygon points="700,400 900,160 1100,400" fill="#1a3040" />
        <polygon points="1050,400 1150,200 1200,400" fill="#1a3040" />

        {/* Foreground hills */}
        <ellipse cx="100" cy="400" rx="200" ry="80" fill="#0d1a10" />
        <ellipse cx="400" cy="400" rx="300" ry="90" fill="#0d2010" />
        <ellipse cx="800" cy="400" rx="350" ry="85" fill="#0d1a10" />
        <ellipse cx="1100" cy="400" rx="200" ry="75" fill="#0d2010" />

        {/* Pine trees on hills */}
        {[50, 120, 200, 320, 450, 550, 650, 730, 830, 940, 1050, 1130, 1180].map((tx, i) => (
          <g key={i} transform={`translate(${tx}, 320)`}>
            <rect x="-3" y="0" width="6" height="25" fill="#1a3a1a" />
            <polygon points="0,-35 -14,0 14,0" fill="#1a4a1a" />
            <polygon points="0,-55 -10,-10 10,-10" fill="#2a5a2a" />
          </g>
        ))}

        {/* Ground */}
        <rect x="0" y="370" width="1200" height="30" fill="#0a1508" />
      </svg>
    </div>
  );
}

function HeartExplosion({ trigger }: { trigger: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      color: string; life: number; maxLife: number; size: number; type: string;
    }> = [];

    const COLORS = ["#ff85a1", "#ffd700", "#c77dff", "#fff5e6", "#ff4d7e", "#4a90d9"];
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.4;

    for (let wave = 0; wave < 5; wave++) {
      setTimeout(() => {
        for (let i = 0; i < 60; i++) {
          const angle = (i / 60) * Math.PI * 2;
          const speed = 3 + Math.random() * 5;
          particles.push({
            x: cx + (Math.random() - 0.5) * 20,
            y: cy + (Math.random() - 0.5) * 20,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            life: 0,
            maxLife: 80 + Math.random() * 60,
            size: Math.floor(Math.random() * 4 + 2),
            type: Math.random() < 0.3 ? "heart" : "pixel",
          });
        }
      }, wave * 300);
    }

    let frame = 0;
    const animate = () => {
      if (particles.length === 0 && frame > 200) return;
      frame++;
      ctx.fillStyle = "rgba(13, 13, 26, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1;
        p.vx *= 0.99;

        if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }

        const alpha = (1 - p.life / p.maxLife) * 0.9;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }

      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(frameRef.current);
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

export default function FinaleSection() {
  const [explode, setExplode] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) setTimeout(() => setExplode(true), 1000);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 px-4 overflow-hidden flex flex-col items-center justify-center"
      id="finale"
      style={{ background: "linear-gradient(to bottom, #0d0d1a 0%, #050818 30%, #0d0d1a 100%)" }}
    >
      {/* Background sky */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #020410 0%, #0d0d1a 60%)" }} />

      {/* Stars - lots of them */}
      <StarField density={350} shooting />

      {/* Aurora */}
      <AuroraBorealis />

      {/* Heart explosion */}
      <HeartExplosion trigger={explode} />

      {/* Mountains */}
      <PixelMountain />

      {/* Main content */}
      <motion.div
        ref={contentRef}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        className="relative z-10 text-center space-y-8 max-w-2xl mx-auto"
      >
        {/* Glowing orb */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div
              className="w-24 h-24 rounded-none flex items-center justify-center"
              style={{
                background: "radial-gradient(circle, rgba(255,133,161,0.3) 0%, transparent 70%)",
                boxShadow: "0 0 60px rgba(255,133,161,0.5), 0 0 120px rgba(199,125,255,0.3)",
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" style={{ imageRendering: "pixelated" }}>
                  <rect x="6" y="12" width="12" height="12" fill="#ff85a1" />
                  <rect x="30" y="12" width="12" height="12" fill="#ff85a1" />
                  <rect x="0" y="18" width="48" height="12" fill="#ff85a1" />
                  <rect x="4" y="30" width="40" height="8" fill="#ff85a1" />
                  <rect x="10" y="38" width="28" height="6" fill="#ff85a1" />
                  <rect x="16" y="44" width="16" height="4" fill="#ff85a1" />
                  <rect x="10" y="14" width="4" height="6" fill="rgba(255,255,255,0.5)" />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h2
            className="text-2xl md:text-4xl"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              color: "#ffd700",
              textShadow: "0 0 20px #ffd700, 0 0 60px #f4a261, 0 0 80px #ff85a1, 4px 4px 0 #8b5e3c",
            }}
          >
            {FINAL_MESSAGE.names}
          </h2>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="px-4 py-2 mx-auto inline-block"
          style={{
            background: "rgba(255,133,161,0.1)",
            border: "1px solid rgba(255,133,161,0.4)",
          }}
        >
          <span
            className="text-[#ff85a1] text-xs"
            style={{ fontFamily: "'Press Start 2P', monospace", letterSpacing: "0.15em" }}
          >
            {FINAL_MESSAGE.tagline}
          </span>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.4, duration: 1 }}
          className="relative p-6 md:p-8"
          style={{
            background: "rgba(13, 13, 26, 0.8)",
            boxShadow: "0 0 0 2px #8b5e3c, 0 0 0 4px #ffd700, 0 0 0 6px #8b5e3c, 0 0 60px rgba(255,215,0,0.2)",
          }}
        >
          {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-5 h-5`} style={{ background: "#ffd700" }} />
          ))}

          {FINAL_MESSAGE.message.split("\n").map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.6 + i * 0.12 }}
              className="text-[#fff5e6] leading-loose"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "1.4rem",
                ...(line === "" ? { height: "0.5rem", display: "block" } : {}),
              }}
            >
              {line || " "}
            </motion.p>
          ))}
        </motion.div>

        {/* Date stamp */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 3, type: "spring", bounce: 0.6 }}
          className="mx-auto w-fit"
        >
          <div
            className="px-6 py-3 rotate-[-3deg]"
            style={{
              background: "rgba(255,133,161,0.15)",
              border: "2px solid #ff85a1",
              boxShadow: "0 0 20px rgba(255,133,161,0.3)",
            }}
          >
            <span
              className="text-[#ff85a1] text-xs"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
            >
              ♥ {FINAL_MESSAGE.date} ♥
            </span>
          </div>
        </motion.div>

        {/* Floating hearts at the end */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#ff85a1]"
              style={{
                left: `${10 + i * 12}%`,
                bottom: "20%",
              }}
              animate={{
                y: [0, -200, -400],
                opacity: [0, 0.8, 0],
                scale: [0.5, 1, 0.3],
                x: [(i % 2 === 0 ? -20 : 20), 0, (i % 2 === 0 ? 20 : -20)],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeOut",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
                <rect x="1" y="3" width="3" height="3" fill="currentColor" />
                <rect x="8" y="3" width="3" height="3" fill="currentColor" />
                <rect x="0" y="5" width="12" height="3" fill="currentColor" />
                <rect x="1" y="8" width="10" height="2" fill="currentColor" />
                <rect x="3" y="10" width="6" height="1" fill="currentColor" />
                <rect x="5" y="11" width="2" height="1" fill="currentColor" />
              </svg>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
