"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CoupleHolding, CoupleBack } from "@/components/shared/PixelCharacters";
import StarField from "@/components/shared/StarField";

/* ─── Fundo de FAZENDA (cena diurna) ─── */
function FarmBackground() {
  return (
    <div className="absolute inset-0">
      {/* Céu gradiente quente */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(175deg, #87ceeb 0%, #b8e0f7 25%, #ffd8a0 55%, #ffbf70 75%, #eba060 100%)",
        }}
      />

      {/* Raios de sol */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: "8%",
              left: "58%",
              width: "2px",
              height: "110vh",
              background: "linear-gradient(to bottom, rgba(255,220,100,0.5), transparent)",
              transform: `rotate(${-20 + i * 8}deg)`,
              transformOrigin: "top center",
            }}
          />
        ))}
      </div>

      {/* Nuvens pixel */}
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice">
        {/* Nuvens distantes */}
        <g opacity="0.85">
          <rect x="80" y="60" width="120" height="28" rx="12" fill="white" />
          <rect x="100" y="40" width="80" height="30" rx="14" fill="white" />
          <rect x="60" y="70" width="50" height="20" rx="10" fill="white" />
        </g>
        <g opacity="0.8">
          <rect x="320" y="45" width="100" height="24" rx="10" fill="white" />
          <rect x="340" y="28" width="60" height="26" rx="12" fill="white" />
        </g>
        <g opacity="0.7">
          <rect x="900" y="55" width="130" height="26" rx="12" fill="white" />
          <rect x="920" y="35" width="90" height="30" rx="14" fill="white" />
          <rect x="880" y="65" width="50" height="18" rx="8" fill="white" />
        </g>
        <g opacity="0.75">
          <rect x="1150" y="40" width="110" height="24" rx="10" fill="white" />
          <rect x="1170" y="22" width="70" height="28" rx="12" fill="white" />
        </g>

        {/* Montanhas fundo */}
        <ellipse cx="200" cy="520" rx="350" ry="180" fill="#8cb87a" opacity="0.6" />
        <ellipse cx="700" cy="540" rx="450" ry="200" fill="#7aaa68" opacity="0.5" />
        <ellipse cx="1200" cy="510" rx="380" ry="170" fill="#8cb87a" opacity="0.55" />

        {/* Colinas verdes */}
        <ellipse cx="0" cy="600" rx="300" ry="160" fill="#5a9e4a" />
        <ellipse cx="350" cy="620" rx="420" ry="180" fill="#4a8e3a" />
        <ellipse cx="800" cy="630" rx="500" ry="190" fill="#5a9e4a" />
        <ellipse cx="1300" cy="610" rx="380" ry="165" fill="#4a8e3a" />
        <ellipse cx="1500" cy="640" rx="300" ry="150" fill="#5a9e4a" />

        {/* Árvores de cerejeira (direita, próximas à casa) */}
        {/* Tronco */}
        <rect x="1100" y="300" width="18" height="140" fill="#8B5E3C" />
        <rect x="1130" y="350" width="14" height="100" fill="#8B5E3C" />
        {/* Folhagem rosa cerejeira */}
        <ellipse cx="1109" cy="275" rx="65" ry="55" fill="#F9A8D4" opacity="0.9" />
        <ellipse cx="1080" cy="295" rx="50" ry="45" fill="#F472B6" opacity="0.8" />
        <ellipse cx="1140" cy="285" rx="55" ry="48" fill="#F9A8D4" opacity="0.85" />
        <ellipse cx="1137" cy="325" rx="48" ry="40" fill="#FBCFE8" opacity="0.75" />
        {/* Pétalas caindo */}
        {[[1060, 350], [1090, 370], [1120, 340], [1150, 360], [1080, 390]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="5" ry="7" fill="#F9A8D4" opacity="0.7"
            transform={`rotate(${i * 25}, ${x}, ${y})`} />
        ))}

        {/* Árvore verde esquerda */}
        <rect x="60" y="350" width="14" height="120" fill="#6B3A2A" />
        <ellipse cx="67" cy="320" rx="50" ry="60" fill="#2d6a4f" />
        <ellipse cx="45" cy="340" rx="35" ry="45" fill="#3d8a5f" />
        <ellipse cx="90" cy="335" rx="38" ry="48" fill="#2d6a4f" />

        {/* Segunda árvore esquerda */}
        <rect x="20" y="380" width="12" height="100" fill="#6B3A2A" />
        <ellipse cx="26" cy="352" rx="40" ry="50" fill="#3d8a5f" />
        <ellipse cx="8" cy="368" rx="28" ry="38" fill="#2d6a4f" />
        <ellipse cx="44" cy="360" rx="32" ry="42" fill="#3d8a5f" />
      </svg>

      {/* Casa da fazenda (SVG detalhado, canto direito) */}
      <svg
        className="absolute"
        style={{ right: "5%", bottom: "18%", width: "380px", height: "320px" }}
        viewBox="0 0 380 320"
      >
        {/* Sombra */}
        <ellipse cx="190" cy="315" rx="170" ry="12" fill="rgba(0,0,0,0.12)" />
        {/* Paredes */}
        <rect x="40" y="120" width="300" height="180" fill="#E8D5B0" />
        <rect x="40" y="120" width="300" height="10" fill="#D4C090" />
        {/* Telhado */}
        <polygon points="20,125 190,10 360,125" fill="#A05030" />
        <polygon points="30,125 190,20 350,125" fill="#C06040" />
        {/* Listras do telhado */}
        {[40, 70, 100, 130, 160].map((y, i) => (
          <line key={i} x1={190 - (y - 10) * 1.7} y1={20 + y} x2={190 + (y - 10) * 1.7} y2={20 + y}
            stroke="#A05030" strokeWidth="2" />
        ))}
        {/* Chaminé */}
        <rect x="240" y="30" width="28" height="60" fill="#8B5E3C" />
        <rect x="234" y="26" width="40" height="10" fill="#7A4E2A" />
        {/* Fumaça */}
        <ellipse cx="254" cy="18" rx="10" ry="7" fill="rgba(200,200,200,0.4)" />
        <ellipse cx="260" cy="8" rx="8" ry="6" fill="rgba(200,200,200,0.3)" />
        {/* Janela principal */}
        <rect x="60" y="140" width="70" height="60" fill="#9BCDEF" />
        <rect x="60" y="140" width="70" height="4" fill="#8B5E3C" />
        <rect x="60" y="140" width="4" height="60" fill="#8B5E3C" />
        <rect x="126" y="140" width="4" height="60" fill="#8B5E3C" />
        <rect x="60" y="200" width="70" height="4" fill="#8B5E3C" />
        <line x1="95" y1="140" x2="95" y2="200" stroke="#8B5E3C" strokeWidth="3" />
        <line x1="60" y1="170" x2="130" y2="170" stroke="#8B5E3C" strokeWidth="3" />
        {/* Vasos com flores nas janelas */}
        <rect x="55" y="195" width="20" height="8" fill="#C06040" />
        <rect x="57" y="188" width="4" height="8" fill="#E8729A" />
        <rect x="63" y="185" width="4" height="10" fill="#FF85A1" />
        <rect x="69" y="188" width="4" height="8" fill="#E8729A" />
        <rect x="108" y="195" width="20" height="8" fill="#C06040" />
        <rect x="110" y="188" width="4" height="8" fill="#FFD700" />
        <rect x="116" y="185" width="4" height="10" fill="#FFA500" />
        <rect x="122" y="188" width="4" height="8" fill="#FFD700" />
        {/* Porta */}
        <rect x="155" y="175" width="70" height="125" rx="4" fill="#8B5E3C" />
        <rect x="158" y="178" width="64" height="119" rx="3" fill="#7A4E2A" />
        {/* Coração na porta */}
        <rect x="182" y="228" width="4" height="4" fill="#D4536A" />
        <rect x="192" y="228" width="4" height="4" fill="#D4536A" />
        <rect x="178" y="230" width="22" height="4" fill="#D4536A" />
        <rect x="180" y="234" width="18" height="3" fill="#D4536A" />
        <rect x="183" y="237" width="12" height="2" fill="#D4536A" />
        <rect x="186" y="239" width="6" height="2" fill="#D4536A" />
        {/* Maçaneta */}
        <circle cx="215" cy="245" r="4" fill="#C8962A" />
        {/* Janela superior */}
        <rect x="240" y="140" width="80" height="70" fill="#9BCDEF" />
        <rect x="240" y="140" width="80" height="4" fill="#8B5E3C" />
        <rect x="240" y="140" width="4" height="70" fill="#8B5E3C" />
        <rect x="316" y="140" width="4" height="70" fill="#8B5E3C" />
        <rect x="240" y="206" width="80" height="4" fill="#8B5E3C" />
        <line x1="280" y1="140" x2="280" y2="206" stroke="#8B5E3C" strokeWidth="3" />
        <line x1="240" y1="173" x2="320" y2="173" stroke="#8B5E3C" strokeWidth="3" />
        {/* Cerca */}
        {[40, 70, 100, 130, 160, 200, 230, 260, 290, 320, 350].map((x, i) => (
          <rect key={i} x={x} y="285" width="8" height="30" fill="#C8962A" rx="2" />
        ))}
        <rect x="30" y="294" width="330" height="8" fill="#B07820" />
        {/* Caixa de correio com coração */}
        <rect x="328" y="245" width="30" height="24" rx="3" fill="#6B6B6B" />
        <rect x="325" y="255" width="36" height="4" fill="#555" />
        <rect x="328" y="232" width="6" height="18" fill="#888" />
        <rect x="330" y="238" width="12" height="8" fill="#D4536A" />
        {/* Pássaro na caixa de correio */}
        <rect x="354" y="240" width="8" height="6" fill="#F5F5DC" />
        <rect x="356" y="236" width="6" height="6" fill="#F5F5DC" />
        <rect x="362" y="238" width="4" height="2" fill="#FFA500" />
        <rect x="354" y="244" width="4" height="4" fill="#F5F5DC" />
        <rect x="358" y="244" width="4" height="4" fill="#F5F5DC" />
      </svg>

      {/* Terreno/grama */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: "linear-gradient(to top, #3a8a2a, #4a9e3a, #5aaa4a)" }}
      />

      {/* Caminho de terra */}
      <svg className="absolute bottom-0 left-0 w-full h-56" viewBox="0 0 1400 220" preserveAspectRatio="none">
        <ellipse cx="700" cy="220" rx="220" ry="80" fill="#A0784A" opacity="0.9" />
        <ellipse cx="700" cy="220" rx="180" ry="60" fill="#B8925A" opacity="0.8" />
        {/* Textura do chão */}
        {[[640, 195], [690, 205], [730, 192], [660, 210], [720, 208]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="10" height="4" fill="rgba(139,94,60,0.4)" rx="2" />
        ))}
      </svg>

      {/* Flores no jardim */}
      <svg className="absolute bottom-20 left-0 w-full h-40" viewBox="0 0 1400 160" preserveAspectRatio="none">
        {[80, 160, 240, 320, 400, 920, 1000, 1080, 1160, 1240, 1320].map((x, i) => {
          const colors = ["#FF85A1", "#FFD700", "#FF6B9D", "#E8729A", "#9B59B6", "#FF4D7E"];
          const c = colors[i % colors.length];
          const h = 40 + (i % 3) * 15;
          return (
            <g key={i} transform={`translate(${x}, ${120 - (i % 3) * 10})`}>
              <rect x="-2" y={-(h)} width="4" height={h} fill="#2d6a4f" />
              {i % 2 === 0 ? (
                <>
                  <rect x="-10" y={-(h + 10)} width="20" height="14" fill={c} rx="4" />
                  <rect x="-6" y={-(h + 14)} width="12" height="8" fill={c} rx="3" />
                  <rect x="-3" y={-(h + 8)} width="6" height="6" fill="#FFF5E6" rx="2" />
                </>
              ) : (
                <>
                  <ellipse cx="0" cy={-(h + 10)} rx="10" ry="12" fill={c} />
                  <ellipse cx="0" cy={-(h + 8)} rx="6" ry="7" fill={c} opacity="0.8" />
                  <rect x="-3" y={-(h + 12)} width="6" height="6" fill="#FFD700" rx="2" />
                </>
              )}
            </g>
          );
        })}
        {/* Girassóis */}
        {[500, 540, 860, 900].map((x, i) => (
          <g key={`s${i}`} transform={`translate(${x}, 80)`}>
            <rect x="-3" y="-70" width="6" height="70" fill="#4a8a3e" />
            {/* Pétalas */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, j) => (
              <ellipse key={j} cx={Math.cos(angle * Math.PI / 180) * 18} cy={-70 + Math.sin(angle * Math.PI / 180) * 18}
                rx="8" ry="5" fill="#FFD700" transform={`rotate(${angle}, ${Math.cos(angle * Math.PI / 180) * 18}, ${-70 + Math.sin(angle * Math.PI / 180) * 18})`} />
            ))}
            <circle cx="0" cy="-70" r="10" fill="#5C3318" />
            <circle cx="0" cy="-70" r="6" fill="#7A4E2A" />
          </g>
        ))}
        {/* Cerca */}
        {[...Array(35)].map((_, i) => (
          <rect key={`f${i}`} x={i * 40} y="40" width="8" height="70" fill="#C8962A" rx="2" />
        ))}
        <rect x="0" y="58" width="1400" height="8" fill="#B07820" />
        <rect x="0" y="88" width="1400" height="8" fill="#B07820" />
      </svg>

      {/* Borboletas animadas */}
      {[[20, 45], [75, 35], [82, 55]].map(([x, y], i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{
            y: [0, -15, -5, -20, 0],
            x: [0, 10, -5, 15, 0],
          }}
          transition={{ duration: 5 + i * 2, repeat: Infinity, delay: i * 1.5 }}
        >
          <svg width="20" height="16" viewBox="0 0 20 16" style={{ imageRendering: "pixelated" }}>
            <rect x="0" y="2" width="8" height="6" fill={["#FF85A1", "#C77DFF", "#FFD700"][i]} rx="3" />
            <rect x="12" y="2" width="8" height="6" fill={["#FF85A1", "#C77DFF", "#FFD700"][i]} rx="3" />
            <rect x="0" y="8" width="6" height="5" fill={["#FF6B9D", "#A04DCC", "#F4A261"][i]} rx="2" />
            <rect x="14" y="8" width="6" height="5" fill={["#FF6B9D", "#A04DCC", "#F4A261"][i]} rx="2" />
            <rect x="9" y="1" width="2" height="14" fill="#3d1a0a" />
            <rect x="7" y="0" width="6" height="2" fill="#3d1a0a" />
          </svg>
        </motion.div>
      ))}

      {/* Pássaro voando */}
      <motion.div
        className="absolute"
        style={{ top: "20%", left: "65%" }}
        animate={{ x: [-20, 20, -20], y: [0, -10, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <svg width="24" height="14" viewBox="0 0 24 14" style={{ imageRendering: "pixelated" }}>
          <rect x="8" y="4" width="8" height="4" fill="#8B5E3C" />
          <rect x="6" y="6" width="4" height="4" fill="#8B5E3C" />
          <rect x="14" y="6" width="4" height="4" fill="#8B5E3C" />
          <rect x="0" y="4" width="8" height="2" fill="#8B5E3C" />
          <rect x="16" y="4" width="8" height="2" fill="#8B5E3C" />
          <rect x="10" y="2" width="4" height="4" fill="#6B3A2A" />
          <rect x="14" y="4" width="4" height="2" fill="#FFA500" />
        </svg>
      </motion.div>

      {/* Placa de madeira */}
      <div
        className="absolute"
        style={{ left: "38%", bottom: "22%", transform: "translateX(-50%)" }}
      >
        <svg width="120" height="80" viewBox="0 0 120 80" style={{ imageRendering: "pixelated" }}>
          <rect x="54" y="36" width="12" height="44" fill="#8B5E3C" />
          <rect x="10" y="4" width="100" height="50" rx="4" fill="#C8962A" />
          <rect x="10" y="4" width="100" height="4" fill="#B07820" />
          <rect x="10" y="4" width="4" height="50" fill="#B07820" />
          <rect x="106" y="4" width="4" height="50" fill="#B07820" />
          <rect x="10" y="50" width="100" height="4" fill="#B07820" />
          <rect x="18" y="14" width="84" height="32" rx="2" fill="#D4A840" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pb-4">
          <p
            className="text-center text-[10px] font-bold leading-tight"
            style={{ fontFamily: "'Lato', sans-serif", color: "#5C3318", maxWidth: "80px" }}
          >
            Nosso cantinho especial
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Fundo NOTURNO ─── */
function NightBackground() {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(175deg, #04030f 0%, #0d0820 20%, #160c30 45%, #1e1240 60%, #2a1a50 80%, #3a2a40 100%)" }}
      />
      {/* Auroras */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-48 w-full"
          style={{ top: `${10 + i * 6}%`, background: `linear-gradient(90deg, transparent, ${["rgba(45,158,126,0.4)", "rgba(74,144,217,0.3)", "rgba(199,125,255,0.25)"][i]}, transparent)`, filter: "blur(20px)" }}
          animate={{ x: ["-80%", "180%"] }}
          transition={{ duration: 14 + i * 5, repeat: Infinity, delay: i * 4, ease: "linear" }}
        />
      ))}
      {/* Lua grande */}
      <div className="absolute" style={{ top: "8%", right: "10%", width: "160px", height: "160px" }}>
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(circle at 40% 40%, #fffce0 0%, #fef3c7 50%, #fde68a 100%)",
            boxShadow: "0 0 60px rgba(255,240,160,0.6), 0 0 120px rgba(255,230,100,0.3)",
          }}
        />
        {/* Cratera pixel */}
        <div className="absolute" style={{ top: "20%", left: "30%", width: "20px", height: "20px", borderRadius: "50%", background: "rgba(200,180,100,0.3)" }} />
        <div className="absolute" style={{ top: "50%", left: "55%", width: "14px", height: "14px", borderRadius: "50%", background: "rgba(200,180,100,0.25)" }} />
        <div className="absolute" style={{ top: "65%", left: "25%", width: "10px", height: "10px", borderRadius: "50%", background: "rgba(200,180,100,0.2)" }} />
      </div>
      {/* Montanhas noturnas */}
      <svg className="absolute bottom-0 w-full h-64" viewBox="0 0 1400 260" preserveAspectRatio="none">
        <polygon points="0,260 180,60 360,260" fill="#0d1520" />
        <polygon points="200,260 480,30 760,260" fill="#111c2a" />
        <polygon points="500,260 750,50 1000,260" fill="#0d1520" />
        <polygon points="800,260 1080,70 1360,260" fill="#111c2a" />
        <polygon points="1100,260 1300,90 1500,260" fill="#0d1520" />
        {/* Neve */}
        <polygon points="180,60 155,110 205,110" fill="rgba(255,245,230,0.7)" />
        <polygon points="480,30 450,85 510,85" fill="rgba(255,245,230,0.75)" />
        <polygon points="750,50 720,105 780,105" fill="rgba(255,245,230,0.7)" />
        <polygon points="1080,70 1050,125 1110,125" fill="rgba(255,245,230,0.65)" />
        {/* Pinheiros */}
        {[80, 150, 300, 380, 550, 640, 860, 950, 1150, 1220, 1330].map((x, i) => (
          <g key={i} transform={`translate(${x}, 180)`}>
            <rect x="-4" y="20" width="8" height="50" fill="#1a2a1a" />
            <polygon points="0,-40 -18,20 18,20" fill="#1a3a1a" />
            <polygon points="0,-60 -14,0 14,0" fill="#2a4a2a" />
          </g>
        ))}
        {/* Lanternas */}
        {[300, 500, 700, 900, 1100].map((x, i) => (
          <g key={`l${i}`} transform={`translate(${x}, 170)`}>
            <rect x="-2" y="-60" width="4" height="60" fill="#5C3318" />
            <rect x="-12" y="-80" width="24" height="28" fill="#C8962A" rx="3" />
            <rect x="-10" y="-78" width="20" height="24" fill="#FFD700" opacity="0.7" />
            <ellipse cx="0" cy="-52" rx="14" ry="6" fill="rgba(255,200,50,0.4)" />
          </g>
        ))}
        {/* Solo */}
        <rect x="0" y="230" width="1400" height="30" fill="#0d1510" />
      </svg>
    </div>
  );
}

/* ─── Pétalas caindo ─── */
function FallingPetals({ count = 18 }: { count?: number }) {
  const petals = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 95 + 2}%`,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 8 + Math.floor(Math.random() * 8),
    color: ["#F9A8D4", "#FCA5A5", "#FBCFE8", "#FFD6E0", "#FF85A1"][Math.floor(Math.random() * 5)],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ left: p.left, top: "-20px", width: p.size, height: p.size * 0.7, background: p.color, opacity: 0.85 }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 30, -20, 40, -10, 20],
            rotate: [0, 180, 360, 540, 720],
            opacity: [0.9, 0.8, 0.7, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Partículas mágicas ─── */
function MagicSparkles() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 90 + 5}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" style={{ imageRendering: "pixelated" }}>
            <rect x="5" y="0" width="2" height="12" fill="#C8962A" />
            <rect x="0" y="5" width="12" height="2" fill="#C8962A" />
            <rect x="3" y="3" width="2" height="2" fill="#FFD700" />
            <rect x="7" y="3" width="2" height="2" fill="#FFD700" />
            <rect x="3" y="7" width="2" height="2" fill="#FFD700" />
            <rect x="7" y="7" width="2" height="2" fill="#FFD700" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nightRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <div ref={sectionRef} id="hero">
      {/* ── Cena 1: Fazenda diurna ── */}
      <section className="relative min-h-screen overflow-hidden flex items-center">
        <FarmBackground />
        <FallingPetals count={20} />
        <MagicSparkles />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Texto esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="flex-1 space-y-6 text-left"
            style={{ opacity: fadeOut }}
          >
            {/* Linha decorativa pixel */}
            <div className="flex items-center gap-3">
              <div className="w-16 h-0.5 bg-[#d4536a]" />
              <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
                <rect x="2" y="2" width="5" height="5" fill="#d4536a" />
                <rect x="9" y="2" width="5" height="5" fill="#d4536a" />
                <rect x="0" y="4" width="16" height="5" fill="#d4536a" />
                <rect x="1" y="9" width="14" height="3" fill="#d4536a" />
                <rect x="3" y="12" width="10" height="2" fill="#d4536a" />
              </svg>
              <div className="w-16 h-0.5 bg-[#d4536a]" />
            </div>

            <h1
              className="leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}
            >
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold">Uma aventura que</span>
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold">começou quando</span>
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold italic" style={{ color: "#d4536a" }}>
                te encontrei
              </span>
              <motion.span
                className="text-2xl"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              > ✦</motion.span>
            </h1>

            <p
              className="text-lg leading-relaxed max-w-md"
              style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e" }}
            >
              Entre risadas bobas, planos sonhados e dias simples,
              construímos algo que o tempo não apaga:{" "}
              <span className="font-bold" style={{ color: "#d4536a" }}>
                nosso amor, nossas memórias e o lar que criamos juntos.
              </span>
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary px-7 py-3 rounded-full flex items-center gap-2 text-base"
              >
                <svg width="14" height="13" viewBox="0 0 14 13" style={{ imageRendering: "pixelated" }}>
                  <rect x="2" y="2" width="4" height="4" fill="white" />
                  <rect x="8" y="2" width="4" height="4" fill="white" />
                  <rect x="0" y="4" width="14" height="4" fill="white" />
                  <rect x="1" y="8" width="12" height="3" fill="white" />
                  <rect x="3" y="11" width="8" height="2" fill="white" />
                </svg>
                Começar aventura
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("map")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-secondary px-7 py-3 rounded-full flex items-center gap-2 text-base"
              >
                <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
                  <rect x="2" y="0" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="0" y="2" width="4" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="4" y="6" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="12" y="4" width="4" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                Ver memórias
              </motion.button>
            </div>

            {/* Scroll indicator */}
            <motion.div
              className="flex items-center gap-3 pt-4"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
                <rect x="2" y="2" width="5" height="5" fill="#d4536a" />
                <rect x="9" y="2" width="5" height="5" fill="#d4536a" />
                <rect x="0" y="4" width="16" height="5" fill="#d4536a" />
                <rect x="1" y="9" width="14" height="3" fill="#d4536a" />
              </svg>
              <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#7a3b1e", opacity: 0.75 }}>
                Role para continuar
              </span>
              <div className="w-12 h-0.5 bg-[#d4536a] opacity-40" />
            </motion.div>
          </motion.div>

          {/* Centro: personagens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, type: "spring", bounce: 0.3 }}
            className="relative flex-shrink-0"
          >
            <CoupleHolding scale={3.5} />
          </motion.div>
        </div>

        {/* Cards informativos no bottom */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div
            className="mx-4 mb-4 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{ background: "rgba(254, 246, 232, 0.95)", border: "1.5px solid rgba(200,150,42,0.25)", boxShadow: "0 -4px 30px rgba(61,26,10,0.08)" }}
          >
            {[
              { icon: "💝", title: "A nossa história", desc: "Cada capítulo escrito com carinho, cada momento que valeu a pena viver." },
              { icon: "💫", title: "Momentos", desc: "Pequenos instantes que se tornaram inesquecíveis." },
              { icon: "☕", title: "Planos", desc: "Sonhos que fazemos juntos e que nos movem." },
              { icon: "🏡", title: "Nosso Lar", desc: "O lugar onde o amor vira rotina feliz." },
            ].slice(0, 3).map((card, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{card.icon}</span>
                <div>
                  <h3 className="font-bold text-base mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.8 }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Cena 2: Noite estrelada com casal de costas ── */}
      <section ref={nightRef} className="relative min-h-screen overflow-hidden flex items-center">
        <NightBackground />
        <StarField density={220} shooting />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* Texto esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
            className="flex-1 space-y-6"
          >
            {/* Decoração linha */}
            <div className="flex items-center gap-3">
              <div className="w-16 h-0.5 bg-[#ffd700]" />
              <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
                <rect x="2" y="2" width="5" height="5" fill="#ffd700" />
                <rect x="9" y="2" width="5" height="5" fill="#ffd700" />
                <rect x="0" y="4" width="16" height="5" fill="#ffd700" />
                <rect x="1" y="9" width="14" height="3" fill="#ffd700" />
              </svg>
              <div className="w-16 h-0.5 bg-[#ffd700]" />
            </div>

            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#fef6e8" }}>
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold">Feliz Dia dos</span>
              <span
                className="block text-4xl md:text-5xl lg:text-6xl font-bold italic"
                style={{ color: "#ffd700", textShadow: "0 0 30px rgba(255,215,0,0.5)" }}
              >
                Namorados
              </span>
            </h2>

            <p
              className="text-lg leading-relaxed max-w-md"
              style={{ fontFamily: "'Lato', sans-serif", color: "rgba(254,246,232,0.85)" }}
            >
              Depois de tantas histórias, risadas e sonhos,
              descobrimos que o nosso lugar favorito é sempre ao lado um do outro.
            </p>
            <p
              className="text-lg font-bold"
              style={{ fontFamily: "'Lato', sans-serif", color: "#d4536a" }}
            >
              Que nossa aventura nunca tenha fim.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary px-7 py-3 rounded-full flex items-center gap-2 text-base"
              >
                ♥ Continuar nossa aventura
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("greenhouse")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 rounded-full flex items-center gap-2 text-base"
                style={{ background: "rgba(254,246,232,0.12)", border: "2px solid rgba(254,246,232,0.4)", color: "#fef6e8", fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
              >
                📷 Rever memórias
              </motion.button>
            </div>

            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "rgba(254,246,232,0.5)" }}
            >
              ✦ Nossa história continua...
            </motion.p>
          </motion.div>

          {/* Casal de costas olhando a lua */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.3 }}
            className="flex-shrink-0"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <CoupleBack scale={3.5} />
            </motion.div>
          </motion.div>
        </div>

        {/* Cards no bottom cena noturna */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div
            className="mx-4 mb-4 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
            style={{ background: "rgba(13,8,32,0.9)", border: "1.5px solid rgba(199,125,255,0.2)", boxShadow: "0 -4px 30px rgba(0,0,0,0.3)" }}
          >
            {[
              { icon: "💝", title: "Para sempre com você", desc: "Você é meu lar, meu sonho realizado e a melhor parte de todos os meus dias.", cta: "Eu te escolho, hoje e sempre.", ctaColor: "#d4536a" },
              { icon: "🌸", title: "As próximas estações", desc: "Novas plantações, novos planos, novas memórias... mas o mesmo coração batendo junto com o seu.", cta: "Nosso futuro, nosso jeito, nosso amor.", ctaColor: "#c77dff" },
            ].map((card, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{card.icon}</span>
                <div>
                  <h3 className="font-bold text-base mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#fef6e8" }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-2" style={{ fontFamily: "'Lato', sans-serif", color: "rgba(254,246,232,0.7)" }}>
                    {card.desc}
                  </p>
                  <p className="text-sm font-bold italic" style={{ fontFamily: "'Lato', sans-serif", color: card.ctaColor }}>
                    {card.cta}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Banner de rodapé */}
          <div
            className="mx-4 mb-4 px-6 py-3 rounded-xl flex items-center justify-center gap-4"
            style={{ background: "rgba(13,8,32,0.8)", border: "1px solid rgba(199,125,255,0.15)" }}
          >
            <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
              <rect x="2" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="9" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="0" y="4" width="16" height="5" fill="#d4536a" />
              <rect x="1" y="9" width="14" height="3" fill="#d4536a" />
            </svg>
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(254,246,232,0.7)", fontSize: "0.9rem" }}>
              Obrigada por fazer parte da minha história. Eu amo você.
            </p>
            <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
              <rect x="2" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="9" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="0" y="4" width="16" height="5" fill="#d4536a" />
              <rect x="1" y="9" width="14" height="3" fill="#d4536a" />
            </svg>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
