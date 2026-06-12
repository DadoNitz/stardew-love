"use client";

import { motion } from "framer-motion";

// ─── Ela: cabelo vermelho longo, vestido rosa, flor no cabelo ───
export function PixelGirl({ scale = 1, flipped = false }: { scale?: number; flipped?: boolean }) {
  return (
    <svg
      width={56 * scale} height={80 * scale}
      viewBox="0 0 56 80"
      style={{ imageRendering: "pixelated", transform: flipped ? "scaleX(-1)" : "none" }}
    >
      {/* Cabelo vermelho longo — atrás */}
      <rect x="14" y="8" width="28" height="4" fill="#8B1A1A" />
      <rect x="10" y="12" width="8" height="32" fill="#A52020" />
      <rect x="38" y="12" width="8" height="28" fill="#A52020" />
      <rect x="8" y="40" width="8" height="16" fill="#8B1A1A" />
      <rect x="40" y="38" width="8" height="12" fill="#8B1A1A" />
      {/* Rosto */}
      <rect x="14" y="12" width="28" height="20" fill="#FFD6B3" />
      {/* Cabelo topo */}
      <rect x="12" y="6" width="32" height="10" fill="#CC2222" />
      <rect x="10" y="8" width="6" height="8" fill="#CC2222" />
      <rect x="40" y="8" width="6" height="8" fill="#CC2222" />
      <rect x="16" y="4" width="24" height="6" fill="#E03030" />
      {/* Flor no cabelo */}
      <rect x="38" y="4" width="8" height="8" fill="#FFD700" />
      <rect x="36" y="6" width="12" height="4" fill="#FFD700" />
      <rect x="40" y="2" width="4" height="10" fill="#FF85A1" />
      <rect x="41" y="5" width="2" height="2" fill="#FF4D7E" />
      {/* Olhos castanhos */}
      <rect x="18" y="18" width="5" height="5" fill="#4A2C0A" />
      <rect x="33" y="18" width="5" height="5" fill="#4A2C0A" />
      <rect x="20" y="18" width="2" height="2" fill="white" />
      <rect x="35" y="18" width="2" height="2" fill="white" />
      {/* Bochechas rosadas */}
      <rect x="13" y="23" width="7" height="4" fill="#FFB3C6" style={{ opacity: 0.65 }} />
      <rect x="36" y="23" width="7" height="4" fill="#FFB3C6" style={{ opacity: 0.65 }} />
      {/* Boca sorrindo */}
      <rect x="22" y="27" width="12" height="2" fill="#C9785A" />
      <rect x="20" y="25" width="2" height="2" fill="#C9785A" />
      <rect x="34" y="25" width="2" height="2" fill="#C9785A" />
      {/* Pescoço */}
      <rect x="24" y="32" width="8" height="4" fill="#FFD6B3" />
      {/* Vestido rosa — corpo */}
      <rect x="14" y="36" width="28" height="22" fill="#E8729A" />
      <rect x="10" y="40" width="4" height="16" fill="#E8729A" />
      <rect x="42" y="40" width="4" height="16" fill="#E8729A" />
      {/* Detalhes do vestido */}
      <rect x="18" y="40" width="20" height="2" fill="#F5A0C0" />
      <rect x="18" y="46" width="20" height="2" fill="#F5A0C0" />
      <rect x="18" y="52" width="20" height="2" fill="#F5A0C0" />
      {/* Saia */}
      <rect x="10" y="58" width="36" height="10" fill="#D45A80" />
      <rect x="8" y="62" width="40" height="6" fill="#C44070" />
      {/* Renda da saia */}
      {[8, 14, 20, 26, 32, 38, 44].map((x, i) => (
        <rect key={i} x={x} y="68" width="4" height="3" fill="#F5A0C0" />
      ))}
      {/* Pernas */}
      <rect x="18" y="68" width="8" height="8" fill="#FFD6B3" />
      <rect x="30" y="68" width="8" height="8" fill="#FFD6B3" />
      {/* Botas */}
      <rect x="16" y="74" width="12" height="6" fill="#8B5E3C" />
      <rect x="28" y="74" width="12" height="6" fill="#8B5E3C" />
      <rect x="14" y="76" width="14" height="4" fill="#6B3A2A" />
      <rect x="28" y="76" width="14" height="4" fill="#6B3A2A" />
    </svg>
  );
}

// ─── Ele: cabelo preto, olhos verdes, macacão azul, botas ───
export function PixelBoy({ scale = 1, flipped = false }: { scale?: number; flipped?: boolean }) {
  return (
    <svg
      width={56 * scale} height={80 * scale}
      viewBox="0 0 56 80"
      style={{ imageRendering: "pixelated", transform: flipped ? "scaleX(-1)" : "none" }}
    >
      {/* Cabelo preto */}
      <rect x="12" y="4" width="32" height="8" fill="#1A1A1A" />
      <rect x="10" y="8" width="36" height="6" fill="#2A2A2A" />
      <rect x="8" y="10" width="6" height="8" fill="#1A1A1A" />
      <rect x="42" y="10" width="6" height="6" fill="#1A1A1A" />
      {/* Rosto */}
      <rect x="12" y="12" width="32" height="20" fill="#FFD6B3" />
      {/* Olhos VERDES */}
      <rect x="16" y="18" width="6" height="6" fill="#1A6B1A" />
      <rect x="34" y="18" width="6" height="6" fill="#1A6B1A" />
      <rect x="18" y="18" width="3" height="3" fill="#2ECC2E" />
      <rect x="36" y="18" width="3" height="3" fill="#2ECC2E" />
      <rect x="19" y="18" width="1" height="1" fill="white" />
      <rect x="37" y="18" width="1" height="1" fill="white" />
      {/* Sobrancelhas pretas */}
      <rect x="15" y="15" width="8" height="2" fill="#111" />
      <rect x="33" y="15" width="8" height="2" fill="#111" />
      {/* Bochechas */}
      <rect x="11" y="24" width="6" height="3" fill="#FFCCAA" style={{ opacity: 0.5 }} />
      <rect x="39" y="24" width="6" height="3" fill="#FFCCAA" style={{ opacity: 0.5 }} />
      {/* Sorriso */}
      <rect x="22" y="27" width="12" height="2" fill="#C9785A" />
      <rect x="20" y="25" width="2" height="2" fill="#C9785A" />
      <rect x="34" y="25" width="2" height="2" fill="#C9785A" />
      {/* Pescoço */}
      <rect x="22" y="32" width="12" height="4" fill="#FFD6B3" />
      {/* Camisa bege */}
      <rect x="14" y="36" width="28" height="10" fill="#E8D5B0" />
      <rect x="10" y="40" width="4" height="8" fill="#E8D5B0" />
      <rect x="42" y="40" width="4" height="8" fill="#E8D5B0" />
      {/* Suspensórios do macacão */}
      <rect x="20" y="36" width="4" height="20" fill="#4A6E9E" />
      <rect x="32" y="36" width="4" height="20" fill="#4A6E9E" />
      {/* Macacão azul jeans */}
      <rect x="14" y="48" width="28" height="18" fill="#5580B4" />
      {/* Botões do macacão */}
      <rect x="22" y="50" width="3" height="3" fill="#C8962A" />
      <rect x="31" y="50" width="3" height="3" fill="#C8962A" />
      {/* Bolso */}
      <rect x="15" y="50" width="10" height="8" fill="#4A6E9E" />
      {/* Dobras das calças */}
      <rect x="14" y="62" width="12" height="2" fill="#4068A0" />
      <rect x="30" y="62" width="12" height="2" fill="#4068A0" />
      {/* Pernas */}
      <rect x="14" y="64" width="12" height="8" fill="#5580B4" />
      <rect x="30" y="64" width="12" height="8" fill="#5580B4" />
      {/* Botas marrons */}
      <rect x="12" y="72" width="16" height="8" fill="#7A4E2A" />
      <rect x="28" y="72" width="16" height="8" fill="#7A4E2A" />
      <rect x="10" y="74" width="18" height="6" fill="#5C3318" />
      <rect x="28" y="74" width="18" height="6" fill="#5C3318" />
    </svg>
  );
}

// Casal de costas, olhando para o horizonte (cena noturna)
export function CoupleBack({ scale = 1 }: { scale?: number }) {
  return (
    <svg
      width={80 * scale} height={90 * scale}
      viewBox="0 0 80 90"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Ele (esquerda) */}
      {/* Cabelo preto */}
      <rect x="4" y="4" width="24" height="8" fill="#1A1A1A" />
      <rect x="2" y="8" width="28" height="6" fill="#2A2A2A" />
      {/* Cabeça */}
      <rect x="4" y="10" width="24" height="18" fill="#FFD6B3" />
      {/* Corpo camisa */}
      <rect x="2" y="28" width="28" height="18" fill="#E8D5B0" />
      <rect x="0" y="32" width="2" height="14" fill="#E8D5B0" />
      <rect x="30" y="32" width="2" height="14" fill="#E8D5B0" />
      {/* Suspensórios */}
      <rect x="8" y="28" width="4" height="22" fill="#4A6E9E" />
      <rect x="20" y="28" width="4" height="22" fill="#4A6E9E" />
      {/* Calça */}
      <rect x="4" y="46" width="24" height="22" fill="#5580B4" />
      {/* Botas */}
      <rect x="2" y="68" width="12" height="10" fill="#5C3318" />
      <rect x="18" y="68" width="12" height="10" fill="#5C3318" />

      {/* Ela (direita) */}
      {/* Cabelo vermelho longo */}
      <rect x="48" y="0" width="26" height="6" fill="#CC2222" />
      <rect x="46" y="4" width="30" height="36" fill="#A52020" />
      {/* Cabeça */}
      <rect x="50" y="8" width="22" height="18" fill="#FFD6B3" />
      {/* Flor */}
      <rect x="68" y="2" width="8" height="6" fill="#FFD700" />
      <rect x="70" y="0" width="4" height="8" fill="#FF85A1" />
      {/* Vestido rosa */}
      <rect x="48" y="26" width="26" height="22" fill="#E8729A" />
      <rect x="46" y="30" width="2" height="16" fill="#E8729A" />
      <rect x="74" y="30" width="2" height="16" fill="#E8729A" />
      {/* Saia */}
      <rect x="44" y="48" width="34" height="12" fill="#D45A80" />
      <rect x="42" y="54" width="38" height="8" fill="#C44070" />
      {/* Pernas/botas */}
      <rect x="48" y="62" width="10" height="16" fill="#FFD6B3" />
      <rect x="64" y="62" width="10" height="16" fill="#FFD6B3" />
      <rect x="46" y="72" width="14" height="6" fill="#6B3A2A" />
      <rect x="62" y="72" width="14" height="6" fill="#6B3A2A" />

      {/* Mãos dadas no centro */}
      <rect x="30" y="44" width="18" height="6" fill="#FFD6B3" />
      <rect x="33" y="42" width="4" height="3" fill="#FFD6B3" />
      <rect x="41" y="42" width="4" height="3" fill="#FFD6B3" />
    </svg>
  );
}

// Casal de frente, sorrindo e de mãos dadas
export function CoupleHolding({ scale = 1 }: { scale?: number }) {
  return (
    <div className="relative flex items-end justify-center" style={{ gap: `${scale * 4}px` }}>
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <PixelGirl scale={scale} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut", delay: 0.9 }}
      >
        <PixelBoy scale={scale} flipped />
      </motion.div>

      {/* Coração flutuante */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${38 + i * 12}%`, bottom: "110%" }}
          animate={{
            y: [-5, -50, -90],
            opacity: [0, 1, 0],
            scale: [0.4, 1, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            delay: i * 0.8,
            ease: "easeOut",
          }}
        >
          <svg width="14" height="13" viewBox="0 0 14 13" style={{ imageRendering: "pixelated" }}>
            <rect x="1" y="2" width="4" height="4" fill="#d4536a" />
            <rect x="9" y="2" width="4" height="4" fill="#d4536a" />
            <rect x="0" y="4" width="14" height="4" fill="#d4536a" />
            <rect x="1" y="8" width="12" height="2" fill="#d4536a" />
            <rect x="3" y="10" width="8" height="2" fill="#d4536a" />
            <rect x="5" y="12" width="4" height="1" fill="#d4536a" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
