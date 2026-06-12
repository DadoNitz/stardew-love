"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const NAV_LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Nossa História", href: "#timeline" },
  { label: "Memórias", href: "#map" },
  { label: "Cartas", href: "#ceremony" },
  { label: "Galeria", href: "#greenhouse" },
  { label: "Linha do Tempo", href: "#timeline" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 40));
  }, [scrollY]);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className="w-full max-w-6xl px-6 py-3 flex items-center justify-between rounded-xl"
        style={{
          background: scrolled ? "rgba(254, 246, 232, 0.97)" : "rgba(254, 246, 232, 0.88)",
          backdropFilter: "blur(12px)",
          border: "1.5px solid rgba(200, 150, 42, 0.25)",
          boxShadow: scrolled
            ? "0 4px 30px rgba(61, 26, 10, 0.15)"
            : "0 2px 16px rgba(61, 26, 10, 0.08)",
          transition: "all 0.3s ease",
        }}
      >
        {/* Logo */}
        <button onClick={() => scrollTo("#hero")} className="flex items-center gap-3 group">
          <div className="relative">
            <svg width="36" height="36" viewBox="0 0 36 36" style={{ imageRendering: "pixelated" }}>
              <rect x="4" y="8" width="8" height="8" fill="#d4536a" />
              <rect x="20" y="8" width="8" height="8" fill="#d4536a" />
              <rect x="0" y="12" width="36" height="8" fill="#d4536a" />
              <rect x="2" y="20" width="32" height="6" fill="#d4536a" />
              <rect x="6" y="26" width="24" height="4" fill="#d4536a" />
              <rect x="12" y="30" width="12" height="4" fill="#d4536a" />
              {/* Leaves */}
              <rect x="2" y="4" width="8" height="6" fill="#4a8a3e" />
              <rect x="26" y="4" width="8" height="6" fill="#4a8a3e" />
              {/* Shine */}
              <rect x="6" y="10" width="3" height="4" fill="rgba(255,255,255,0.4)" />
            </svg>
          </div>
          <span
            className="text-xl font-bold group-hover:text-[#d4536a] transition-colors"
            style={{ fontFamily: "'Playfair Display', serif", color: "#3d1a0a" }}
          >
            Nossa Fazenda
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link, i) => (
            <button
              key={i}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-medium transition-colors hover:text-[#d4536a] relative group"
              style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e" }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#d4536a] transition-all group-hover:w-full" />
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo("#finale")}
            className="px-5 py-2 rounded-full btn-primary text-sm flex items-center gap-2"
          >
            Para você
            <svg width="14" height="14" viewBox="0 0 14 14" style={{ imageRendering: "pixelated" }}>
              <rect x="2" y="3" width="4" height="4" fill="white" />
              <rect x="8" y="3" width="4" height="4" fill="white" />
              <rect x="0" y="5" width="14" height="4" fill="white" />
              <rect x="1" y="9" width="12" height="3" fill="white" />
              <rect x="3" y="12" width="8" height="2" fill="white" />
            </svg>
          </motion.button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: "#7a3b1e" }}
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "" }} />
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-4 right-4 rounded-xl p-4 space-y-3"
          style={{ background: "rgba(254, 246, 232, 0.98)", border: "1.5px solid rgba(200, 150, 42, 0.3)", boxShadow: "0 8px 30px rgba(61, 26, 10, 0.15)" }}
        >
          {NAV_LINKS.map((link, i) => (
            <button
              key={i}
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left py-2 px-3 rounded-lg hover:bg-[#fde8ef] transition-colors text-sm font-medium"
              style={{ fontFamily: "'Lato', sans-serif", color: "#7a3b1e" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#finale")}
            className="w-full py-2 rounded-full btn-primary text-sm"
          >
            Para você ♥
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}
