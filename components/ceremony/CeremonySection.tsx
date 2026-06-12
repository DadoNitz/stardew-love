"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import PetalRain from "@/components/shared/PetalRain";
import PixelParticles from "@/components/shared/PixelParticles";
import { CoupleHolding } from "@/components/shared/PixelCharacters";

// ============================================================
// PERSONALIZE AQUI: Mensagem principal da cerimônia
// ============================================================
const CEREMONY_VOWS = [
  "Hoje e sempre, escolho você.",
  "Em cada amanhecer, é o seu sorriso que ilumina o meu mundo.",
  "Você é minha aventura favorita, meu lar, meu melhor amigo.",
  "Prometo estar ao seu lado em cada capítulo desta história.",
  "Você tornou o mundo mais bonito só por existir nele.",
];

const CEREMONY_MESSAGE = {
  title: "Para o meu amor",
  // Personalize esta mensagem ↓
  message: `Cada dia ao seu lado é como um novo capítulo num livro que eu nunca quero terminar de ler.

Você trouxe cores que eu nem sabia que existiam para a minha vida.

Neste Dia dos Namorados, quero que saiba que você é a minha aventura favorita — a mais bonita, a mais emocionante, a mais real.

Te amo hoje, amanhã e em todos os dias que ainda vamos viver juntos.`,
};
// ============================================================

function Fireworks({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Array<{
    x: number; y: number; vx: number; vy: number;
    color: string; life: number; maxLife: number; size: number;
  }>>([]);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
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

    const FIREWORK_COLORS = ["#ff85a1", "#ffd700", "#c77dff", "#4a90d9", "#2d9e7e", "#f4a261"];

    function burst(x: number, y: number) {
      const count = 30 + Math.floor(Math.random() * 20);
      const baseColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const speed = 2 + Math.random() * 4;
        particlesRef.current.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: baseColor,
          life: 0,
          maxLife: 60 + Math.random() * 40,
          size: Math.floor(Math.random() * 3 + 2),
        });
      }
    }

    let lastBurst = 0;
    const animate = () => {
      ctx.fillStyle = "rgba(13, 13, 26, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();
      if (now - lastBurst > 600 + Math.random() * 800) {
        burst(
          canvas.width * (0.2 + Math.random() * 0.6),
          canvas.height * (0.1 + Math.random() * 0.5)
        );
        lastBurst = now;
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.vx *= 0.98;

        if (p.life >= p.maxLife) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const alpha = (1 - p.life / p.maxLife) * 0.9;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }

      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

function VowCard({ vow, index }: { vow: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 40 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, type: "spring", bounce: 0.4 }}
      className="relative p-4 text-center"
      style={{
        background: "rgba(255, 133, 161, 0.08)",
        border: "2px solid rgba(255, 133, 161, 0.3)",
        boxShadow: "0 0 15px rgba(255, 133, 161, 0.1)",
      }}
    >
      {/* Corner hearts */}
      {["top-1 left-1", "top-1 right-1", "bottom-1 left-1", "bottom-1 right-1"].map((pos, i) => (
        <div key={i} className={`absolute ${pos} text-xs`} style={{ color: "#ff85a1", opacity: 0.5 }}>♥</div>
      ))}

      <p
        className="text-[#fff5e6] text-sm leading-relaxed"
        style={{ fontFamily: "'VT323', monospace", fontSize: "1.3rem" }}
      >
        "{vow}"
      </p>
    </motion.div>
  );
}

export default function CeremonySection() {
  const [petalActive, setPetalActive] = useState(false);
  const [fireworksActive, setFireworksActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const coupleRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });
  const isCoupleInView = useInView(coupleRef, { once: true });
  const isMessageInView = useInView(messageRef, { once: true });

  useEffect(() => {
    if (isCoupleInView) {
      setTimeout(() => setPetalActive(true), 500);
      setTimeout(() => setFireworksActive(true), 1500);
    }
  }, [isCoupleInView]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 px-4 overflow-hidden"
      id="ceremony"
      style={{ background: "linear-gradient(to bottom, #0d0d1a 0%, #1a0820 50%, #0d0d1a 100%)" }}
    >
      {/* Effects */}
      <PetalRain active={petalActive} intensity={40} />
      <Fireworks active={fireworksActive} />
      <PixelParticles count={30} />

      {/* Arch decorations */}
      <div className="absolute top-0 left-0 right-0 h-64 pointer-events-none">
        <svg viewBox="0 0 1200 250" preserveAspectRatio="none" className="w-full h-full">
          {/* Arch */}
          <path
            d="M 0 250 Q 600 0 1200 250"
            stroke="rgba(255, 133, 161, 0.2)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 100 250 Q 600 30 1100 250"
            stroke="rgba(199, 125, 255, 0.15)"
            strokeWidth="2"
            fill="none"
          />
          {/* Hanging flowers */}
          {[10, 20, 35, 50, 65, 80, 90].map((xPct, i) => {
            const x = xPct * 12;
            const y = 250 - Math.sin((xPct / 100) * Math.PI) * 220;
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <line x1="0" y1="0" x2="0" y2="20" stroke="#2d6a4f" strokeWidth="1" />
                <circle cx="0" cy="24" r="6" fill={["#ff85a1", "#ffd700", "#c77dff"][i % 3]} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Title */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: -40 }}
        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16 relative z-10"
      >
        <div
          className="text-[10px] mb-4 text-[#ff85a1]"
          style={{ fontFamily: "'Press Start 2P', monospace", letterSpacing: "0.3em" }}
        >
          ✦ A CERIMÔNIA ✦
        </div>
        <h2
          className="text-xl md:text-2xl text-[#fff5e6]"
          style={{
            fontFamily: "'Press Start 2P', monospace",
            textShadow: "0 0 20px #ff85a1, 0 0 60px #c77dff, 3px 3px 0 #8b2040",
          }}
        >
          Nossa promessa
          <br />
          <span style={{ color: "#ff85a1" }}>de amor</span>
        </h2>
      </motion.div>

      {/* Couple */}
      <motion.div
        ref={coupleRef}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isCoupleInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: "spring", bounce: 0.5, duration: 1 }}
        className="flex justify-center mb-16 relative z-10"
      >
        {/* Aisle decorations */}
        <div className="relative">
          {/* Glow behind couple */}
          <div
            className="absolute inset-0 blur-3xl"
            style={{ background: "radial-gradient(ellipse, rgba(255,133,161,0.3) 0%, transparent 70%)" }}
          />
          <CoupleHolding />
        </div>
      </motion.div>

      {/* Vows */}
      <div className="relative z-10 max-w-2xl mx-auto space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isCoupleInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <span
            className="text-[10px] text-[#ff85a1]"
            style={{ fontFamily: "'Press Start 2P', monospace", letterSpacing: "0.2em" }}
          >
            ♥ NOSSAS PROMESSAS ♥
          </span>
        </motion.div>

        {CEREMONY_VOWS.map((vow, i) => (
          <VowCard key={i} vow={vow} index={i} />
        ))}
      </div>

      {/* Love letter */}
      <motion.div
        ref={messageRef}
        initial={{ opacity: 0, y: 60 }}
        animate={isMessageInView ? { opacity: 1, y: 0 } : {}}
        transition={{ type: "spring", bounce: 0.3, duration: 1 }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <div
          className="p-6 md:p-8 bg-[#0d0d1a] relative"
          style={{
            boxShadow: "0 0 0 2px #8b5e3c, 0 0 0 4px #ff85a1, 0 0 0 6px #8b5e3c, 0 0 40px rgba(255,133,161,0.3)",
          }}
        >
          {/* Corner roses */}
          {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-lg`}>🌹</div>
          ))}

          <div className="text-center mb-6">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block text-3xl mb-3"
            >
              ♥
            </motion.div>
            <h3
              className="text-sm"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                color: "#ff85a1",
                textShadow: "0 0 10px #ff85a1",
              }}
            >
              {CEREMONY_MESSAGE.title}
            </h3>
          </div>

          <div className="space-y-4">
            {CEREMONY_MESSAGE.message.split("\n\n").map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isMessageInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.2 }}
                className="text-[#fff5e6]/90 leading-loose text-center"
                style={{ fontFamily: "'VT323', monospace", fontSize: "1.3rem" }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isMessageInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.5 }}
            className="text-right mt-6"
          >
            <span
              className="text-[#ff85a1] text-xs"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
            >
              Com amor, ♥
            </span>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d1a] to-transparent pointer-events-none" />
    </section>
  );
}
