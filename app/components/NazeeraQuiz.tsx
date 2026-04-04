"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUIZ_QUESTIONS = [
  {
    question: "What makes our little moments special?",
    options: ["The random talks", "The smiles", "Everything", "Just being with you"],
    answer: "Everything",
    message: "You're right... it's absolutely everything! ❤️"
  },
  {
    question: "How do you make me feel?",
    options: ["Happy", "Lucky", "Special", "All of the above"],
    answer: "All of the above",
    message: "Exactly! You are my favorite person. ✨"
  },
  {
    question: "Should we scroll a little more? 😉",
    options: ["Yes!", "Maybe...", "Wait, one more hug!", "Definitely yes!"],
    answer: "Yes!",
    message: "Let's go! Almost there... 🌸"
  }
];

export function NazeeraQuiz({ onComplete }: { onComplete?: () => void }) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);

  const handleOption = (opt: string) => {
    setSelected(opt);
    setTimeout(() => {
      if (step < QUIZ_QUESTIONS.length - 1) {
        setStep(step + 1);
        setSelected(null);
      } else {
        setIsDone(true);
        if (onComplete) onComplete();
      }
    }, 1500);
  };

  if (isDone) {
    return (
      <div className="quiz-container done">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <h3>Yay! You passed! 💖</h3>
          <p>You know us so well. Now keep scrolling for the final surprise...</p>
        </motion.div>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[step];

  return (
    <div className="quiz-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          className="quiz-card"
        >
          <p className="quiz-step">Question {step + 1} of {QUIZ_QUESTIONS.length}</p>
          <h3>{q.question}</h3>
          
          <div className="quiz-options">
            {q.options.map((opt) => (
              <button
                key={opt}
                className={`quiz-opt ${selected === opt ? "selected" : ""}`}
                onClick={() => !selected && handleOption(opt)}
                disabled={!!selected}
              >
                {opt}
              </button>
            ))}
          </div>

          {selected && (
            <motion.p 
              initial={{ y: 10, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              className="quiz-feedback"
            >
              {q.message}
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
