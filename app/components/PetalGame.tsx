"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PETAL_TYPES = ["🌸", "🌹", "🏵️", "🌻", "💐"];
const SPECIAL_TYPE = "💖";

export function PetalGame({ onComplete }: { onComplete?: () => void }) {
  const [score, setScore] = useState(0);
  const [petals, setPetals] = useState<Array<{ id: number; x: number; emoji: string; isSpecial: boolean }>>([]);
  const [pops, setPops] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);
  const nextId = useRef(0);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    if (hasEnded) return;

    const spawnRate = Math.max(300, 800 - score * 40);
    const interval = setInterval(() => {
      const id = nextId.current++;
      const isSpecial = Math.random() > 0.85;
      
      setPetals((prev) => [
        ...prev,
        {
          id,
          x: Math.random() * 85 + 7.5,
          emoji: isSpecial ? SPECIAL_TYPE : PETAL_TYPES[Math.floor(Math.random() * PETAL_TYPES.length)],
          isSpecial,
        },
      ]);

      setTimeout(() => {
        setPetals((prev) => prev.filter((p) => p.id !== id));
      }, 3500);
    }, spawnRate);

    return () => clearInterval(interval);
  }, [hasEnded, score]);

  const onCatch = (id: number, x: number, y: number, isSpecial: boolean) => {
    const points = isSpecial ? 3 : 1;
    setScore((s) => s + points);
    setPetals((prev) => prev.filter((p) => p.id !== id));
    
    // Add pop effect
    const popId = Math.random();
    setPops((prev) => [...prev, { id: popId, x, y, emoji: isSpecial ? "✨💖✨" : "✨" }]);
    setTimeout(() => setPops((prev) => prev.filter((p) => p.id !== popId)), 600);

    if (score + points >= 20 && !hasEnded) {
      setHasEnded(true);
      if (onComplete) onComplete();
    }
  };

  if (hasEnded) {
    return (
      <div className="petal-game done">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="game-success-msg"
        >
          <h2 className="highlight">You won the flowers, pretty girl 🌸</h2>
          <p>
            Final Score: <span className="highlight">{score}</span>
          </p>
          <p>The last romantic card is unlocked below. Go open it. 💛</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="petal-game">
      <div className="game-stats">
        <p className="game-hint">Catch 20 points to unlock the final card. Hearts are worth 3. ✨</p>
        <div className="game-progress-wrapper">
          <motion.div 
            className="game-progress-bar"
            initial={{ width: 0 }}
            animate={{ width: `${(score / 20) * 100}%` }}
          />
        </div>
        <p className="game-score">Score: {score} / 20</p>
      </div>

      <div className="game-area">
        <AnimatePresence>
          {petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: -60, opacity: 0, scale: 0.8 }}
              animate={{ y: 600, opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 3.5, ease: "linear" }}
              className={`game-petal ${p.isSpecial ? "special" : ""}`}
              style={{ left: `${p.x}%` }}
              onPointerDown={(e) => {
                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                onCatch(p.id, p.x, rect.top, p.isSpecial);
              }}
            >
              {p.emoji}
            </motion.div>
          ))}

          {pops.map((pop) => (
            <motion.div
              key={pop.id}
              initial={{ opacity: 1, scale: 0.5, y: pop.y }}
              animate={{ opacity: 0, scale: 2, y: pop.y - 100 }}
              className="game-pop"
              style={{ left: `${pop.x}%` }}
            >
              {pop.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
