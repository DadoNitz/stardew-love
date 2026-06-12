"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "hero", label: "Início", color: "#ff85a1" },
  { id: "timeline", label: "Nossa História", color: "#c77dff" },
  { id: "map", label: "Nossos Lugares", color: "#4a90d9" },
  { id: "greenhouse", label: "A Estufa", color: "#2d9e7e" },
  { id: "ceremony", label: "A Cerimônia", color: "#ff85a1" },
  { id: "finale", label: "Para Sempre", color: "#ffd700" },
];

export default function NavDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 hidden md:flex">
      {SECTIONS.map((section) => {
        const isActive = active === section.id;
        return (
          <motion.button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            className="group relative flex items-center justify-end gap-2"
            whileHover={{ x: -4 }}
          >
            {/* Label tooltip */}
            <div
              className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none px-2 py-1"
              style={{
                background: `${section.color}20`,
                border: `1px solid ${section.color}60`,
                fontFamily: "'VT323', monospace",
                fontSize: "0.9rem",
                color: section.color,
              }}
            >
              {section.label}
            </div>

            {/* Dot */}
            <motion.div
              animate={{
                scale: isActive ? 1.4 : 1,
                boxShadow: isActive ? `0 0 10px ${section.color}` : "none",
              }}
              className="w-3 h-3"
              style={{
                background: isActive ? section.color : `${section.color}50`,
                border: `2px solid ${section.color}`,
              }}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
