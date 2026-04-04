"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SurpriseButton({ label = "Click for a Surprise! ✨" }: { label?: string }) {
  const [isExploding, setIsExploding] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  const onClick = () => {
    setIsExploding(true);
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: Math.random(),
      angle: Math.random() * Math.PI * 2,
      velocity: (Math.random() * 8 + 4) * 50,
      emoji: ["🌸", "🌹", "💖", "✨", "🏵️"][Math.floor(Math.random() * 5)]
    }));
    setParticles(newParticles);
    setTimeout(() => {
      setIsExploding(false);
      setParticles([]);
    }, 2000);
  };

  return (
    <div className="surprise-wrapper">
      <button className="surprise-btn" onClick={onClick}>
        {label}
      </button>

      <AnimatePresence>
        {isExploding && particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
            animate={{
              x: Math.cos(p.angle) * p.velocity,
              y: Math.sin(p.angle) * p.velocity,
              opacity: 0,
              scale: 1.5,
              rotate: 360
            }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="surprise-particle"
          >
            {p.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
