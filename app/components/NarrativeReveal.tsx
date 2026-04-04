"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NarrativeRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export function NarrativeReveal({ 
  children, 
  delay = 0, 
  direction = "up",
  className = "" 
}: NarrativeRevealProps) {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      x: 0,
      transition: { 
        duration: 0.9, 
        delay, 
        ease: [0.21, 1.02, 0.47, 0.98] as any 
      } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
