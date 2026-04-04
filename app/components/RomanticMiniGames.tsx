"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HEART_TARGET = 7;

export function RomanticMiniGames({ onComplete }: { onComplete?: () => void }) {
  const [heartCount, setHeartCount] = useState(0);
  const heartsDone = heartCount >= HEART_TARGET;

  useEffect(() => {
    if (heartsDone) {
      onComplete?.();
    }
  }, [heartsDone, onComplete]);

  return (
    <div className="mini-games-grid">
      <div className={`mini-game-card${heartsDone ? " done" : ""}`}>
        <p className="mini-game-kicker">Little Heart Game</p>
        <h3>Tap the heart until the love meter is full.</h3>
        <motion.button
          whileTap={{ scale: 0.92 }}
          className="heart-tap-button"
          onClick={() => setHeartCount((count) => Math.min(HEART_TARGET, count + 1))}
        >
          💗
        </motion.button>
        <div className="mini-meter">
          <motion.div
            className="mini-meter-fill"
            initial={{ width: 0 }}
            animate={{ width: `${(heartCount / HEART_TARGET) * 100}%` }}
          />
        </div>
        <p className="mini-game-feedback">
          {heartsDone
            ? "Full. Now the final card is ready for you. 💖"
            : `${heartCount} / ${HEART_TARGET} hearts collected`}
        </p>
      </div>
    </div>
  );
}
