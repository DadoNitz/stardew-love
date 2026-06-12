"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Fireflies from "@/components/shared/Fireflies";
import PixelParticles from "@/components/shared/PixelParticles";

// ============================================================
// PERSONALIZE AQUI: Fotos surgindo como flores raras
// ============================================================
const FLOWERS = [
  {
    id: 1,
    name: "Rosa Eterna",
    rarity: "Lendária",
    description: "A primeira foto que eu mais amo de nós.",
    // photo: "/images/flor1.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#ff85a1",
    petals: ["#ff85a1", "#ff6b9d", "#ffb3c6", "#ff4d7e"],
    delay: 0,
  },
  {
    id: 2,
    name: "Orquídea Mágica",
    rarity: "Épica",
    description: "Um momento especial que não consigo esquecer.",
    // photo: "/images/flor2.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#c77dff",
    petals: ["#c77dff", "#9b59b6", "#e0aaff", "#7b2fff"],
    delay: 0.3,
  },
  {
    id: 3,
    name: "Girassol Encantado",
    rarity: "Rara",
    description: "Você é meu sol, iluminando todos os meus dias.",
    // photo: "/images/flor3.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#ffd700",
    petals: ["#ffd700", "#f4a261", "#ffec6e", "#e8a000"],
    delay: 0.6,
  },
  {
    id: 4,
    name: "Jasmim Estrelado",
    rarity: "Incomum",
    description: "Um dos nossos momentos mais bonitos juntos.",
    // photo: "/images/flor4.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#2d9e7e",
    petals: ["#2d9e7e", "#1a7a5e", "#4fcca0", "#0d5a40"],
    delay: 0.9,
  },
  {
    id: 5,
    name: "Tulipa do Amor",
    rarity: "Especial",
    description: "Cada dia ao seu lado é um presente único.",
    // photo: "/images/flor5.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#ff6b9d",
    petals: ["#ff6b9d", "#ff4d7e", "#ffb3c6", "#d4006a"],
    delay: 1.2,
  },
  {
    id: 6,
    name: "Cosmos Noturno",
    rarity: "Mítica",
    description: "A foto mais mágica da nossa história.",
    // photo: "/images/flor6.jpg",  // ← Adicione foto aqui
    photo: null,
    color: "#4a90d9",
    petals: ["#4a90d9", "#2a70b9", "#80bcff", "#1a50a9"],
    delay: 1.5,
  },
];
// ============================================================

const RARITY_COLORS: Record<string, string> = {
  "Mítica": "#ffd700",
  "Lendária": "#ff85a1",
  "Épica": "#c77dff",
  "Rara": "#4a90d9",
  "Especial": "#2d9e7e",
  "Incomum": "#f4a261",
};

function PixelFlower({ flower, onClick }: { flower: typeof FLOWERS[0]; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0, opacity: 0, y: 60, rotate: -15 }}
      animate={isInView ? { scale: 1, opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{ delay: flower.delay, type: "spring", bounce: 0.5, duration: 0.8 }}
      className="cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={hovered ? { scale: 1.08, y: -8 } : { scale: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.4 }}
        className="relative bg-[#0d1a10] p-4 space-y-3"
        style={{
          boxShadow: `0 0 0 2px #8b5e3c, 0 0 0 4px ${flower.color}, 0 0 0 6px #8b5e3c, 0 0 ${hovered ? 30 : 15}px ${flower.color}60`,
        }}
      >
        {/* Corner decorations */}
        {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-3 h-3`} style={{ background: flower.color }} />
        ))}

        {/* Flower SVG */}
        <div className="flex justify-center">
          <motion.div
            animate={{ rotate: hovered ? [0, 10, -10, 0] : 0 }}
            transition={{ duration: 0.5 }}
          >
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ imageRendering: "pixelated" }}>
              {/* Petals */}
              {flower.petals.map((color, i) => {
                const angle = (i / flower.petals.length) * 360;
                const rad = (angle * Math.PI) / 180;
                const px = 32 + Math.cos(rad) * 14;
                const py = 32 + Math.sin(rad) * 14;
                return (
                  <ellipse
                    key={i}
                    cx={px}
                    cy={py}
                    rx="8"
                    ry="12"
                    fill={color}
                    opacity="0.9"
                    transform={`rotate(${angle}, ${px}, ${py})`}
                  />
                );
              })}
              {/* Center */}
              <circle cx="32" cy="32" r="10" fill="#ffd700" />
              <circle cx="32" cy="32" r="6" fill="#f4a261" />
              <circle cx="30" cy="30" r="2" fill="rgba(255,255,255,0.5)" />
              {/* Stem */}
              <rect x="30" y="46" width="4" height="14" fill="#2d6a4f" />
              <rect x="26" y="54" width="8" height="4" fill="#2d6a4f" />
            </svg>
          </motion.div>
        </div>

        {/* Photo or placeholder */}
        <div
          className="aspect-square w-full flex items-center justify-center"
          style={{ background: "#0a1208", border: `1px dashed ${flower.color}40` }}
        >
          {flower.photo ? (
            <img src={flower.photo} alt={flower.name} className="w-full h-full object-cover" />
          ) : (
            <div className="opacity-30 text-center space-y-1">
              <svg width="32" height="32" viewBox="0 0 32 32" style={{ imageRendering: "pixelated", margin: "0 auto" }}>
                <rect x="2" y="4" width="28" height="24" fill="none" stroke={flower.color} strokeWidth="2" />
                <rect x="6" y="8" width="6" height="6" fill={flower.color} opacity="0.5" />
                <polygon points="2,28 10,16 16,22 22,14 30,28" fill={flower.color} opacity="0.3" />
              </svg>
              <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: flower.color }}>sua foto</p>
            </div>
          )}
        </div>

        {/* Rarity badge */}
        <div
          className="text-center py-1 text-[8px]"
          style={{
            fontFamily: "'Press Start 2P', monospace",
            background: `${RARITY_COLORS[flower.rarity]}20`,
            border: `1px solid ${RARITY_COLORS[flower.rarity]}`,
            color: RARITY_COLORS[flower.rarity],
          }}
        >
          ★ {flower.rarity}
        </div>

        {/* Name */}
        <h3
          className="text-center text-sm font-bold"
          style={{ fontFamily: "'Playfair Display', serif", color: flower.color }}
        >
          {flower.name}
        </h3>
      </motion.div>
    </motion.div>
  );
}

function FlowerModal({ flower, onClose }: { flower: typeof FLOWERS[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0, rotate: -10, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0, rotate: 10, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.4 }}
        className="relative max-w-md w-full bg-[#0d1a10] p-2"
        style={{
          boxShadow: `0 0 0 3px #8b5e3c, 0 0 0 6px ${flower.color}, 0 0 0 9px #8b5e3c, 0 0 60px ${flower.color}60`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-5 h-5`} style={{ background: flower.color }} />
        ))}

        <div className="p-6 space-y-4">
          {/* Animated flower icon */}
          <motion.div
            className="flex justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg width="80" height="80" viewBox="0 0 64 64" style={{ imageRendering: "pixelated" }}>
              {flower.petals.map((color, i) => {
                const angle = (i / flower.petals.length) * 360;
                const rad = (angle * Math.PI) / 180;
                const px = 32 + Math.cos(rad) * 14;
                const py = 32 + Math.sin(rad) * 14;
                return <ellipse key={i} cx={px} cy={py} rx="8" ry="12" fill={color} opacity="0.9" transform={`rotate(${angle}, ${px}, ${py})`} />;
              })}
              <circle cx="32" cy="32" r="10" fill="#ffd700" />
              <circle cx="32" cy="32" r="6" fill="#f4a261" />
              <circle cx="30" cy="30" r="2" fill="rgba(255,255,255,0.5)" />
              <rect x="30" y="46" width="4" height="14" fill="#2d6a4f" />
            </svg>
          </motion.div>

          {/* Rarity + name */}
          <div className="text-center space-y-2">
            <div
              className="inline-block px-3 py-1 text-[8px]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                background: `${RARITY_COLORS[flower.rarity]}20`,
                border: `1px solid ${RARITY_COLORS[flower.rarity]}`,
                color: RARITY_COLORS[flower.rarity],
              }}
            >
              ★ {flower.rarity}
            </div>
            <h3
              className="text-base leading-relaxed"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                color: flower.color,
                textShadow: `0 0 10px ${flower.color}`,
              }}
            >
              {flower.name}
            </h3>
          </div>

          {/* Large photo */}
          <div
            className="w-full aspect-video flex items-center justify-center"
            style={{ background: "#0a1208", border: `2px solid ${flower.color}40` }}
          >
            {flower.photo ? (
              <img src={flower.photo} alt={flower.name} className="w-full h-full object-cover" />
            ) : (
              <div className="opacity-30 text-center space-y-2">
                <svg width="48" height="48" viewBox="0 0 48 48" style={{ imageRendering: "pixelated", margin: "0 auto" }}>
                  <rect x="2" y="6" width="44" height="36" fill="none" stroke={flower.color} strokeWidth="2" />
                  <rect x="8" y="12" width="10" height="10" fill={flower.color} opacity="0.5" />
                  <polygon points="2,42 16,24 26,32 35,20 46,42" fill={flower.color} opacity="0.3" />
                </svg>
                <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "8px", color: flower.color }}>
                  Adicione sua foto aqui
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          <p
            className="text-center text-[#fff5e6]/80 leading-relaxed"
            style={{ fontFamily: "'VT323', monospace", fontSize: "1.3rem" }}
          >
            {flower.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full py-2 text-[9px]"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              background: `${flower.color}20`,
              border: `2px solid ${flower.color}`,
              color: flower.color,
            }}
          >
            ← Voltar à Estufa
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GreenhouseSection() {
  const [activeFlower, setActiveFlower] = useState<typeof FLOWERS[0] | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section
      className="relative min-h-screen py-24 px-4 overflow-hidden"
      id="greenhouse"
      style={{ background: "linear-gradient(to bottom, #0d0d1a 0%, #0d1a10 40%, #051008 70%, #0d0d1a 100%)" }}
    >
      {/* Atmospheric effects */}
      <Fireflies count={30} greenish />
      <PixelParticles count={25} />

      {/* Glass ceiling effect */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={i * 100}
              y1="0"
              x2={i * 100 + 50}
              y2="120"
              stroke="rgba(100,200,150,0.15)"
              strokeWidth="1"
            />
          ))}
          <rect width="1200" height="8" fill="rgba(100,200,150,0.2)" />
          {Array.from({ length: 13 }).map((_, i) => (
            <rect key={i} x={i * 100 - 2} y="0" width="4" height="120" fill="rgba(100,200,150,0.1)" />
          ))}
        </svg>
      </div>

      {/* Title */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: -40 }}
        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-0.5 bg-[#2d9e7e]" />
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "9px", color: "#2d9e7e", letterSpacing: "0.2em" }}>A ESTUFA DO AMOR</span>
          <div className="w-12 h-0.5 bg-[#2d9e7e]" />
        </div>
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: "#fef6e8", textShadow: "0 0 30px rgba(45,158,126,0.4)" }}
        >
          Flores que
          <br />
          <span style={{ color: "#2d9e7e" }}>florescemos juntos</span>
        </h2>
        <p
          className="text-base"
          style={{ fontFamily: "'Lato', sans-serif", color: "rgba(254,246,232,0.7)" }}
        >
          Cada flor guarda um momento especial nosso
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isTitleInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="w-48 h-1 mx-auto mt-4 bg-gradient-to-r from-transparent via-[#2d9e7e] to-transparent"
        />
      </motion.div>

      {/* Flowers grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {FLOWERS.map((flower) => (
          <PixelFlower
            key={flower.id}
            flower={flower}
            onClick={() => setActiveFlower(flower)}
          />
        ))}
      </div>

      {/* Ground with vines */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-24">
          <rect width="1200" height="20" y="80" fill="#0d2010" />
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 60}, 78)`}>
              <path d={`M 0 0 Q 10 -30 20 -10 Q 30 -50 40 -20`} stroke="#1a4020" strokeWidth="2" fill="none" />
              {[0, 1, 2].map(j => (
                <ellipse key={j} cx={j * 15 + 8} cy={-10 - j * 15} rx="5" ry="8" fill="#2d6a4f" opacity="0.6" />
              ))}
            </g>
          ))}
        </svg>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeFlower && (
          <FlowerModal flower={activeFlower} onClose={() => setActiveFlower(null)} />
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d1a] to-transparent pointer-events-none" />
    </section>
  );
}
