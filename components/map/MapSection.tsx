"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import PixelParticles from "@/components/shared/PixelParticles";

// ============================================================
// PERSONALIZE AQUI: Locais especiais no mapa
// ============================================================
const MAP_LOCATIONS = [
  {
    id: "location1",
    name: "Onde nos conhecemos",
    description: "O lugar mágico onde tudo começou. Um momento que mudou nossas vidas para sempre.",
    // photo: "/images/local1.jpg",  // ← Adicione foto aqui
    photo: null,
    x: 20, // posição no mapa (percentagem)
    y: 30,
    icon: "⭐",
    color: "#ff85a1",
    type: "star",
  },
  {
    id: "location2",
    name: "Nosso lugar favorito",
    description: "Aquele cantinho especial que se tornou nosso. Cheio de memórias e risadas.",
    // photo: "/images/local2.jpg",  // ← Adicione foto aqui
    photo: null,
    x: 55,
    y: 45,
    icon: "🏡",
    color: "#f4a261",
    type: "house",
  },
  {
    id: "location3",
    name: "Primeira viagem juntos",
    description: "Aventuramos pelo mundo juntos pela primeira vez. Que saudade desse dia!",
    // photo: "/images/local3.jpg",  // ← Adicione foto aqui
    photo: null,
    x: 75,
    y: 25,
    icon: "🗻",
    color: "#c77dff",
    type: "mountain",
  },
  {
    id: "location4",
    name: "Momento mais especial",
    description: "Um dos dias mais especiais da nossa história. Guardado no coração para sempre.",
    // photo: "/images/local4.jpg",  // ← Adicione foto aqui
    photo: null,
    x: 35,
    y: 65,
    icon: "💫",
    color: "#ffd700",
    type: "sparkle",
  },
  {
    id: "location5",
    name: "Nossa aventura favorita",
    description: "Cada aventura contigo é inesquecível. Este lugar guarda uma memória incrível.",
    // photo: "/images/local5.jpg",  // ← Adicione foto aqui
    photo: null,
    x: 65,
    y: 70,
    icon: "🌸",
    color: "#2d9e7e",
    type: "flower",
  },
];
// ============================================================

function MapPin({ loc, onClick, isActive }: {
  loc: typeof MAP_LOCATIONS[0];
  onClick: () => void;
  isActive: boolean;
}) {
  return (
    <motion.button
      className="absolute cursor-pointer"
      style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: "translate(-50%, -100%)" }}
      onClick={onClick}
      animate={isActive ? { scale: 1.3, y: -8 } : { scale: 1, y: 0 }}
      whileHover={{ scale: 1.2, y: -5 }}
      transition={{ type: "spring", bounce: 0.5 }}
    >
      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-none"
        style={{ background: loc.color, opacity: 0.3 }}
        animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
      />

      {/* Pin body */}
      <div className="relative flex flex-col items-center">
        <div
          className="w-10 h-10 flex items-center justify-center text-lg z-10 relative"
          style={{
            background: `linear-gradient(135deg, ${loc.color}, ${loc.color}80)`,
            border: `3px solid #8b5e3c`,
            boxShadow: `0 0 15px ${loc.color}80, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        >
          {loc.icon}
        </div>
        {/* Pin triangle */}
        <div
          className="w-0 h-0"
          style={{
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderTop: `10px solid ${loc.color}`,
          }}
        />
        {/* Name label */}
        <div
          className="mt-1 px-2 py-1 text-center whitespace-nowrap"
          style={{
            background: `${loc.color}25`,
            border: `1px solid ${loc.color}60`,
            fontFamily: "'VT323', monospace",
            fontSize: "0.9rem",
            color: loc.color,
            maxWidth: "100px",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {loc.name.length > 12 ? loc.name.slice(0, 12) + "..." : loc.name}
        </div>
      </div>
    </motion.button>
  );
}

function LocationModal({ loc, onClose }: { loc: typeof MAP_LOCATIONS[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.5, y: 50, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.4 }}
        className="relative max-w-sm w-full bg-[#0d0d1a] p-2"
        style={{
          boxShadow: `0 0 0 2px #8b5e3c, 0 0 0 4px ${loc.color}, 0 0 0 6px #8b5e3c, 0 0 40px ${loc.color}50`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Corner pieces */}
        {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-4 h-4`} style={{ background: loc.color }} />
        ))}

        <div className="p-6 space-y-4">
          {/* Title */}
          <div className="text-center">
            <span className="text-3xl">{loc.icon}</span>
            <h3
              className="mt-2 text-lg font-bold"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: loc.color,
                textShadow: `0 0 10px ${loc.color}40`,
              }}
            >
              {loc.name}
            </h3>
          </div>

          {/* Photo or placeholder */}
          <div
            className="w-full aspect-video flex items-center justify-center"
            style={{ background: "#1a1230", border: `2px dashed ${loc.color}40` }}
          >
            {loc.photo ? (
              <img src={loc.photo} alt={loc.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center opacity-40 space-y-2">
                <svg width="40" height="40" viewBox="0 0 40 40" style={{ imageRendering: "pixelated", margin: "0 auto" }}>
                  <rect x="2" y="6" width="36" height="28" fill="none" stroke={loc.color} strokeWidth="2" />
                  <rect x="8" y="11" width="8" height="8" fill={loc.color} opacity="0.5" />
                  <polygon points="2,34 14,18 22,26 29,18 38,34" fill={loc.color} opacity="0.3" />
                </svg>
                <p className="text-[9px]" style={{ fontFamily: "'Press Start 2P', monospace", color: loc.color }}>
                  Foto em breve
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          <p
            className="text-center leading-relaxed text-[#fff5e6]/80"
            style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem" }}
          >
            {loc.description}
          </p>

          {/* Close button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full py-2.5 rounded-full text-sm font-bold"
            style={{
              fontFamily: "'Lato', sans-serif",
              background: `${loc.color}20`,
              border: `2px solid ${loc.color}`,
              color: loc.color,
            }}
          >
            ← Voltar ao Mapa
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PixelMap() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {/* Sky */}
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0a3e" />
          <stop offset="100%" stopColor="#2d1a4e" />
        </linearGradient>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3a5e" />
          <stop offset="100%" stopColor="#0d2a4e" />
        </linearGradient>
        <linearGradient id="farmGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d5a3e" />
          <stop offset="100%" stopColor="#1a3a2a" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="400" height="300" fill="url(#skyGrad)" />

      {/* Mountains background */}
      <polygon points="0,200 60,80 120,200" fill="#1a2a3a" />
      <polygon points="80,200 160,60 240,200" fill="#2a3a4a" />
      <polygon points="200,200 300,70 380,200" fill="#1a2a3a" />
      {/* Snow caps */}
      <polygon points="60,80 50,110 70,110" fill="rgba(255,245,230,0.7)" />
      <polygon points="160,60 147,95 173,95" fill="rgba(255,245,230,0.7)" />
      <polygon points="300,70 287,105 313,105" fill="rgba(255,245,230,0.7)" />

      {/* Lake */}
      <ellipse cx="280" cy="240" rx="80" ry="30" fill="url(#waterGrad)" />
      <ellipse cx="280" cy="238" rx="60" ry="15" fill="rgba(100,160,220,0.3)" />
      {/* Water shimmer */}
      <line x1="240" y1="235" x2="260" y2="235" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      <line x1="270" y1="242" x2="300" y2="242" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

      {/* Farm area */}
      <rect x="30" y="190" width="160" height="80" fill="url(#farmGrad)" />
      {/* Farm rows */}
      {[0, 1, 2, 3].map(row => (
        <g key={row}>
          {[0, 1, 2, 3, 4, 5].map(col => (
            <rect key={col} x={40 + col * 22} y={200 + row * 14} width="16" height="10" fill={row % 2 === 0 ? "#3d8a5f" : "#2d6a4f"} />
          ))}
        </g>
      ))}

      {/* Farmhouse */}
      <rect x="50" y="155" width="40" height="30" fill="#8b5e3c" />
      <polygon points="45,155 70,135 95,155" fill="#6b3a2a" />
      <rect x="58" y="165" width="10" height="20" fill="#4a90d9" />
      <rect x="70" y="163" width="12" height="10" fill="#4a90d9" />
      {/* Chimney */}
      <rect x="78" y="138" width="6" height="12" fill="#6b3a2a" />
      {/* Smoke pixels */}
      <rect x="79" y="128" width="4" height="4" fill="rgba(200,200,200,0.5)" />
      <rect x="77" y="120" width="6" height="4" fill="rgba(200,200,200,0.3)" />

      {/* Forest on right */}
      {[310, 330, 350, 370, 390].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, 160)`}>
          <rect x="-3" y="20" width="6" height="25" fill="#5a3520" />
          <polygon points="0,-10 -12,18 12,18" fill="#2d6a4f" />
          <polygon points="0,-22 -9,8 9,8" fill="#3d8a5f" />
        </g>
      ))}

      {/* Path */}
      <path d="M 160 270 Q 220 250 280 220" stroke="#8b7355" strokeWidth="6" fill="none" strokeDasharray="4 2" />

      {/* Stars/sky decorations */}
      {[[30, 20], [90, 15], [150, 25], [200, 10], [250, 18], [320, 12], [370, 22]].map(([sx, sy], i) => (
        <rect key={i} x={sx} y={sy} width="2" height="2" fill="rgba(255,245,230,0.8)" />
      ))}

      {/* River */}
      <path d="M 180 300 Q 200 270 220 250 Q 250 230 270 215" stroke="#4a90d9" strokeWidth="8" fill="none" opacity="0.6" />
      <path d="M 182 300 Q 202 270 222 250 Q 252 230 272 215" stroke="rgba(100,180,255,0.4)" strokeWidth="3" fill="none" />

      {/* Grid overlay (map feel) */}
      {[...Array(8)].map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      ))}
      {[...Array(6)].map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      ))}
    </svg>
  );
}

export default function MapSection() {
  const [activeLocation, setActiveLocation] = useState<typeof MAP_LOCATIONS[0] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });
  const isMapInView = useInView(mapRef, { once: true });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 px-4 overflow-hidden"
      id="map"
      style={{ background: "linear-gradient(to bottom, #0d0d1a 0%, #081428 50%, #0d0d1a 100%)" }}
    >
      {/* Title */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: -40 }}
        animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-0.5 bg-[#4a90d9]" />
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "9px", color: "#4a90d9", letterSpacing: "0.2em" }}>NOSSOS LUGARES</span>
          <div className="w-12 h-0.5 bg-[#4a90d9]" />
        </div>
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: "#fef6e8", textShadow: "0 0 30px rgba(74,144,217,0.4)" }}
        >
          Lugares que guardam
          <br />
          <span style={{ color: "#4a90d9" }}>nossos momentos</span>
        </h2>
        <p className="text-base" style={{ fontFamily: "'Lato', sans-serif", color: "rgba(254,246,232,0.7)" }}>
          Clique nos marcadores para reviver cada memória
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isTitleInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="w-48 h-0.5 mx-auto mt-4 bg-gradient-to-r from-transparent via-[#4a90d9] to-transparent"
        />
      </motion.div>

      {/* Map container */}
      <motion.div
        ref={mapRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <div
          className="relative bg-[#0a1a2e] overflow-hidden"
          style={{
            boxShadow: "0 0 0 3px #8b5e3c, 0 0 0 6px #4a90d9, 0 0 0 9px #8b5e3c, 0 0 40px rgba(74,144,217,0.3)",
          }}
        >
          {/* Map header bar */}
          <div
            className="px-4 py-2 flex items-center justify-between"
            style={{ background: "#8b5e3c", borderBottom: "2px solid #4a90d9" }}
          >
            <span className="text-[9px] text-[#fff5e6]" style={{ fontFamily: "'Press Start 2P', monospace" }}>
              ♥ MAPA DO NOSSO AMOR
            </span>
            <div className="flex gap-2">
              {["#ff85a1", "#ffd700", "#2d9e7e"].map((c, i) => (
                <div key={i} className="w-3 h-3" style={{ background: c }} />
              ))}
            </div>
          </div>

          {/* Map SVG */}
          <div className="relative aspect-[4/3]">
            <PixelMap />

            {/* Location pins */}
            {MAP_LOCATIONS.map((loc) => (
              <MapPin
                key={loc.id}
                loc={loc}
                onClick={() => setActiveLocation(loc)}
                isActive={activeLocation?.id === loc.id}
              />
            ))}
          </div>

          {/* Legend */}
          <div
            className="px-4 py-3 flex flex-wrap gap-4"
            style={{ background: "#0a1220", borderTop: "2px solid #4a90d980" }}
          >
            {MAP_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                className="flex items-center gap-2 hover:opacity-100 opacity-70 transition-opacity"
                onClick={() => setActiveLocation(loc)}
              >
                <div className="w-3 h-3" style={{ background: loc.color }} />
                <span className="text-[8px] text-[#fff5e6]" style={{ fontFamily: "'Press Start 2P', monospace" }}>
                  {loc.icon}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Location Modal */}
      <AnimatePresence>
        {activeLocation && (
          <LocationModal loc={activeLocation} onClose={() => setActiveLocation(null)} />
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d1a] to-transparent pointer-events-none" />
    </section>
  );
}
