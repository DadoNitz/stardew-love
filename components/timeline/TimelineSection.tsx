"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ============================================================
// PERSONALIZE AQUI: marcos do relacionamento
// ============================================================
const TIMELINE_EVENTS = [
  {
    id: 1,
    num: "01",
    date: "12/03/2021",
    title: "Primeiro encontro",
    description: "O dia em que nossos olhares se encontraram e tudo fez sentido.",
    // photo: "/images/foto1.jpg",  // ← coloque o caminho da foto aqui
    photo: null,
    color: "#d4536a",
  },
  {
    id: 2,
    num: "02",
    date: "18/07/2021",
    title: "Primeira viagem",
    description: "A primeira de muitas aventuras lado a lado. O começo dos nossos sonhos juntos.",
    // photo: "/images/foto2.jpg",
    photo: null,
    color: "#c77dff",
  },
  {
    id: 3,
    num: "03",
    date: "22/10/2021",
    title: "Nosso primeiro cinema",
    description: "Entre pipoca, risadas e olhares, nasceu mais uma lembrança especial.",
    // photo: "/images/foto3.jpg",
    photo: null,
    color: "#4a90d9",
  },
  {
    id: 4,
    num: "04",
    date: "11/06/2022",
    title: "Aquele dia inesquecível",
    description: "Promessas, sorrisos e corações alinhados para sempre.",
    // photo: "/images/foto4.jpg",
    photo: null,
    color: "#c8962a",
  },
  {
    id: 5,
    num: "05",
    date: "01/01/2024",
    title: "Planos para o futuro",
    description: "Sonhamos juntos, construímos juntos e seguiremos assim.",
    // photo: "/images/foto5.jpg",
    photo: null,
    color: "#2d9e7e",
  },
];

// MISSÕES DO CORAÇÃO
const HEART_MISSIONS = [
  {
    icon: "🌷",
    title: "Cultivar o amor",
    desc: "Cuidar um do outro todos os dias, com carinho, paciência e admiração.",
    status: "Em andamento",
    statusColor: "#d4536a",
  },
  {
    icon: "🏡",
    title: "Construir nosso lar",
    desc: "Criar um lugar cheio de amor, risadas e lembranças felizes.",
    status: "Em andamento",
    statusColor: "#d4536a",
  },
  {
    icon: "💍",
    title: "Nossa promessa",
    desc: "Continuar escolhendo um ao outro, hoje e em todos os dias.",
    status: "Para sempre",
    statusColor: "#c8962a",
  },
];
// ============================================================

function FarmTimelineBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Céu quente */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #ffecd0 0%, #ffcb8a 20%, #e8b870 40%, #c4d68a 60%, #a8cc6a 80%, #7db84a 100%)" }}
      />

      {/* Nuvens */}
      <svg className="absolute top-0 left-0 w-full" style={{ height: "40%" }} viewBox="0 0 1400 260" preserveAspectRatio="xMidYMid slice">
        <g opacity="0.9">
          <rect x="60" y="30" width="130" height="32" rx="14" fill="white" />
          <rect x="80" y="12" width="90" height="32" rx="16" fill="white" />
          <rect x="40" y="42" width="60" height="22" rx="10" fill="white" />
        </g>
        <g opacity="0.8">
          <rect x="380" y="20" width="100" height="28" rx="12" fill="white" />
          <rect x="400" y="6" width="60" height="28" rx="13" fill="white" />
        </g>
        <g opacity="0.75">
          <rect x="1100" y="25" width="150" height="30" rx="14" fill="white" />
          <rect x="1120" y="8" width="110" height="32" rx="15" fill="white" />
        </g>
        {/* Montanhas distantes */}
        <ellipse cx="200" cy="260" rx="320" ry="140" fill="#8cb87a" opacity="0.4" />
        <ellipse cx="700" cy="280" rx="450" ry="160" fill="#7aaa68" opacity="0.35" />
        <ellipse cx="1200" cy="255" rx="360" ry="130" fill="#8cb87a" opacity="0.4" />
        {/* Casa à direita */}
        <rect x="1060" y="100" width="240" height="150" fill="#E8D5B0" />
        <polygon points="1040,105 1180,20 1320,105" fill="#C06040" />
        <rect x="1186" y="30" width="22" height="50" fill="#8B5E3C" />
        <rect x="1080" y="120" width="55" height="50" fill="#9BCDEF" />
        <line x1="1107" y1="120" x2="1107" y2="170" stroke="#8B5E3C" strokeWidth="2" />
        <line x1="1080" y1="145" x2="1135" y2="145" stroke="#8B5E3C" strokeWidth="2" />
        <rect x="1155" y="140" width="55" height="110" fill="#7A4E2A" rx="2" />
        {/* Árvores */}
        {[80, 140, 300, 1020].map((x, i) => (
          <g key={i} transform={`translate(${x}, 120)`}>
            <rect x="-5" y="30" width="10" height="80" fill="#6B3A2A" />
            <ellipse cx="0" cy="15" rx="42" ry="50" fill="#4a8a3e" />
            <ellipse cx="-15" cy="30" rx="30" ry="38" fill="#3d8a5f" />
            <ellipse cx="18" cy="25" rx="32" ry="42" fill="#4a8a3e" />
          </g>
        ))}
        {/* Árvore cerejeira */}
        <rect x="950" y="140" width="12" height="100" fill="#8B5E3C" />
        <ellipse cx="956" cy="120" rx="55" ry="48" fill="#F9A8D4" opacity="0.9" />
        <ellipse cx="930" cy="138" rx="42" ry="38" fill="#F472B6" opacity="0.8" />
        <ellipse cx="980" cy="130" rx="45" ry="40" fill="#FBCFE8" opacity="0.8" />
        {/* Rio */}
        <path d="M 680 260 Q 750 220 820 200 Q 880 185 920 170" stroke="#6aafe8" strokeWidth="18" fill="none" opacity="0.7" />
        <path d="M 682 260 Q 752 220 822 200" stroke="rgba(180,220,255,0.4)" strokeWidth="6" fill="none" />
        {/* Pato no rio */}
        <ellipse cx="780" cy="215" rx="16" ry="10" fill="white" />
        <ellipse cx="788" cy="208" rx="10" ry="8" fill="white" />
        <rect x="794" y="207" width="8" height="4" fill="#FFA500" rx="2" />
        {/* Ponte */}
        <rect x="830" y="175" width="80" height="16" fill="#C8962A" />
        <rect x="840" y="165" width="8" height="26" fill="#8B5E3C" />
        <rect x="894" y="165" width="8" height="26" fill="#8B5E3C" />
        {[840, 854, 868, 882, 896].map((x, i) => (
          <rect key={i} x={x} y="165" width="6" height="18" fill="#A07828" />
        ))}
      </svg>

      {/* Grama e caminho de pedras */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "55%", background: "linear-gradient(to top, #3a8a2a 0%, #4a9e3a 30%, #5aaa4a 60%, transparent 100%)" }}
      />

      {/* Caminho ondulado de pedras */}
      <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMax meet">
        {/* Caminho principal */}
        <path
          d="M 100 800 Q 300 720 500 680 Q 700 650 900 600 Q 1100 560 1300 500"
          stroke="#C8B88A"
          strokeWidth="80"
          fill="none"
          opacity="0.9"
        />
        {/* Pedras individuais */}
        {[
          [180, 760], [280, 740], [380, 720], [460, 698], [560, 678],
          [660, 660], [760, 640], [860, 618], [960, 596], [1060, 572],
          [1160, 548], [1260, 522],
        ].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={28 + (i % 3) * 6} ry={16 + (i % 2) * 4}
            fill="#D4C490" stroke="#B8A870" strokeWidth="2" />
        ))}
        {/* Flores ao longo do caminho */}
        {[
          [130, 755, "#FF85A1"], [230, 730, "#FFD700"], [330, 710, "#FF6B9D"],
          [830, 605, "#C77DFF"], [930, 580, "#FF85A1"], [1030, 558, "#FFD700"],
          [1130, 534, "#FF6B9D"], [1230, 510, "#4A90D9"],
        ].map(([x, y, c], i) => (
          <g key={`fl${i}`} transform={`translate(${x}, ${y})`}>
            <rect x="-2" y="-20" width="4" height="20" fill="#2d6a4f" />
            <circle cx="0" cy="-22" r="8" fill={c as string} />
            <circle cx="-6" cy="-18" r="6" fill={c as string} opacity="0.8" />
            <circle cx="6" cy="-18" r="6" fill={c as string} opacity="0.8" />
            <circle cx="0" cy="-22" r="4" fill="#FFD700" />
          </g>
        ))}
        {/* Placa direcional */}
        <g transform="translate(1280, 490)">
          <rect x="-4" y="-30" width="8" height="50" fill="#8B5E3C" />
          <rect x="-2" y="-40" width="80" height="24" rx="3" fill="#C8962A" />
          <polygon points="78,-28 90,-28 90,-16 78,-16" fill="#C8962A" />
        </g>
      </svg>

      {/* Flores decorativas */}
      <div className="absolute bottom-16 left-0 right-0 flex justify-between px-16 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.6 }}
          >
            <svg width="32" height="40" viewBox="0 0 32 40" style={{ imageRendering: "pixelated" }}>
              <rect x="14" y="20" width="4" height="20" fill="#2d6a4f" />
              <rect x="6" y="10" width="20" height="14" fill={["#FF85A1", "#FFD700", "#C77DFF", "#FF6B9D", "#4A90D9", "#2d9e7e"][i]} rx="4" />
              <rect x="10" y="6" width="12" height="8" fill={["#FF85A1", "#FFD700", "#C77DFF", "#FF6B9D", "#4A90D9", "#2d9e7e"][i]} rx="3" />
              <rect x="13" y="8" width="6" height="8" fill="#FFD700" rx="2" />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TimelineCard({ event, index }: { event: typeof TIMELINE_EVENTS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.88 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, type: "spring", bounce: 0.3, delay: index * 0.15 }}
      className="relative flex-shrink-0 w-52 md:w-56"
    >
      {/* Número badge */}
      <div
        className="absolute -top-5 -left-3 w-10 h-10 rounded-full flex items-center justify-center z-10 font-bold text-white text-sm"
        style={{ background: event.color, boxShadow: `0 4px 12px ${event.color}60`, fontFamily: "'Lato', sans-serif" }}
      >
        {event.num}
      </div>

      {/* Card */}
      <div
        className="bg-[#fef6e8] rounded-xl p-4 space-y-3"
        style={{
          border: `2px solid rgba(200,150,42,0.25)`,
          boxShadow: "0 8px 24px rgba(61,26,10,0.12)",
        }}
      >
        {/* Foto ou placeholder */}
        <div
          className="w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center"
          style={{ background: `${event.color}15`, border: `2px dashed ${event.color}40` }}
        >
          {event.photo ? (
            <img src={event.photo} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center opacity-40 p-3 space-y-2">
              <svg width="36" height="36" viewBox="0 0 36 36" style={{ imageRendering: "pixelated", margin: "0 auto" }}>
                <rect x="2" y="4" width="32" height="26" fill="none" stroke={event.color} strokeWidth="2" />
                <rect x="6" y="8" width="8" height="8" fill={event.color} opacity="0.5" />
                <polygon points="2,30 12,16 20,24 26,14 34,30" fill={event.color} opacity="0.3" />
              </svg>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "9px", color: event.color }}>Adicione sua foto</p>
            </div>
          )}
        </div>

        {/* Data */}
        <div
          className="flex items-center gap-2 px-3 py-1 rounded-full w-fit"
          style={{ background: `${event.color}18`, border: `1px solid ${event.color}40` }}
        >
          <span style={{ fontSize: "10px", color: event.color }}>📅</span>
          <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "10px", color: event.color, fontWeight: 600 }}>
            {event.date}
          </span>
        </div>

        {/* Título */}
        <h3
          className="font-bold text-sm leading-tight"
          style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}
        >
          {event.title}
        </h3>

        {/* Descrição */}
        <p
          className="text-xs leading-relaxed"
          style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.85 }}
        >
          {event.description}
        </p>

        {/* Lock icon */}
        <div className="flex justify-center">
          <svg width="18" height="20" viewBox="0 0 18 20" style={{ imageRendering: "pixelated" }}>
            <rect x="3" y="9" width="12" height="10" fill={event.color} rx="2" />
            <rect x="5" y="4" width="8" height="8" fill="none" stroke={event.color} strokeWidth="2" rx="4" />
            <rect x="7" y="13" width="4" height="4" fill="white" opacity="0.7" rx="1" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

function MissionCard({ mission, index }: { mission: typeof HEART_MISSIONS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="bg-[#fef6e8] rounded-xl p-5 space-y-3 flex flex-col"
      style={{ border: "2px solid rgba(200,150,42,0.2)", boxShadow: "0 4px 16px rgba(61,26,10,0.08)" }}
    >
      <div className="text-3xl">{mission.icon}</div>
      <h4 className="font-bold text-base" style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}>
        {mission.title}
      </h4>
      <p className="text-sm leading-relaxed flex-1" style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.8 }}>
        {mission.desc}
      </p>
      <div>
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white"
          style={{ background: mission.statusColor, fontFamily: "'Lato', sans-serif" }}
        >
          {mission.status}
        </span>
      </div>
    </motion.div>
  );
}

export default function TimelineSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section
      id="timeline"
      className="relative overflow-hidden"
      style={{ minHeight: "200vh" }}
    >
      <FarmTimelineBackground />

      <div className="relative z-10 pt-24 pb-32 px-6">
        {/* Título principal */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: -40 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Decoração */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-[#d4536a]" />
            <svg width="16" height="14" viewBox="0 0 16 14" style={{ imageRendering: "pixelated" }}>
              <rect x="2" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="9" y="2" width="5" height="5" fill="#d4536a" />
              <rect x="0" y="4" width="16" height="5" fill="#d4536a" />
              <rect x="1" y="9" width="14" height="3" fill="#d4536a" />
            </svg>
            <div className="w-12 h-0.5 bg-[#d4536a]" />
          </div>

          <h2
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a", textShadow: "0 2px 8px rgba(61,26,10,0.1)" }}
          >
            Nossas aventuras
          </h2>
          <p
            className="text-lg font-bold italic mb-2"
            style={{ fontFamily: "'Playfair Display', serif", color: "#d4536a" }}
          >
            ♥ Cada passo, um capítulo do nosso amor ♥
          </p>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.8 }}
          >
            Relembre os momentos que nos trouxeram até aqui.
            Cada memória é um tesouro que guardamos juntos.
          </p>
        </motion.div>

        {/* Timeline cards horizontais */}
        <div className="flex gap-6 overflow-x-auto pb-8 max-w-6xl mx-auto scrollbar-hide justify-start md:justify-center flex-wrap md:flex-nowrap">
          {TIMELINE_EVENTS.map((event, index) => (
            <TimelineCard key={event.id} event={event} index={index} />
          ))}
        </div>

        {/* Seção Missões do coração */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Missões */}
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{ background: "rgba(254,246,232,0.95)", border: "2px solid rgba(200,150,42,0.2)", boxShadow: "0 8px 30px rgba(61,26,10,0.1)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <svg width="24" height="22" viewBox="0 0 24 22" style={{ imageRendering: "pixelated" }}>
                <rect x="3" y="3" width="8" height="8" fill="#d4536a" />
                <rect x="13" y="3" width="8" height="8" fill="#d4536a" />
                <rect x="0" y="7" width="24" height="8" fill="#d4536a" />
                <rect x="2" y="15" width="20" height="5" fill="#d4536a" />
                <rect x="6" y="20" width="12" height="2" fill="#d4536a" />
              </svg>
              <div>
                <h3 className="font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}>
                  Missões do coração
                </h3>
                <p className="text-sm" style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.7 }}>
                  Pequenas metas, grandes sonhos.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HEART_MISSIONS.map((mission, i) => (
                <MissionCard key={i} mission={mission} index={i} />
              ))}
            </div>
          </div>

          {/* Lembrete diário */}
          <div
            className="rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4"
            style={{ background: "rgba(254,246,232,0.95)", border: "2px solid rgba(212,83,106,0.25)", boxShadow: "0 8px 30px rgba(61,26,10,0.1)" }}
          >
            {/* Laço pixel */}
            <svg width="60" height="50" viewBox="0 0 60 50" style={{ imageRendering: "pixelated" }}>
              <ellipse cx="20" cy="22" rx="18" ry="20" fill="#FF85A1" opacity="0.9" />
              <ellipse cx="40" cy="22" rx="18" ry="20" fill="#FF85A1" opacity="0.9" />
              <rect x="24" y="14" width="12" height="18" fill="#d4536a" rx="3" />
              <ellipse cx="20" cy="22" rx="12" ry="13" fill="#FFB3C6" opacity="0.6" />
              <ellipse cx="40" cy="22" rx="12" ry="13" fill="#FFB3C6" opacity="0.6" />
            </svg>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg width="14" height="12" viewBox="0 0 14 12" style={{ imageRendering: "pixelated" }}>
                  <rect x="2" y="2" width="4" height="4" fill="#d4536a" />
                  <rect x="8" y="2" width="4" height="4" fill="#d4536a" />
                  <rect x="0" y="4" width="14" height="4" fill="#d4536a" />
                  <rect x="1" y="8" width="12" height="2" fill="#d4536a" />
                </svg>
                <h3 className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}>
                  Nosso lembrete diário
                </h3>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e", opacity: 0.8 }}>
                Que nunca nos falte motivo para sorrir, namorar, agradecer e sonhar juntos.
              </p>
              <p className="font-bold italic" style={{ fontFamily: "'Playfair Display', serif", color: "#d4536a" }}>
                Eu + Você = Nosso para sempre ♥
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => document.getElementById("ceremony")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary px-6 py-2.5 rounded-full text-sm flex items-center gap-2"
            >
              📮 Deixar recado
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
