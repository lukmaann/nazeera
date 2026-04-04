"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { BouquetScene } from "./components/BouquetScene";
import { NarrativeReveal } from "./components/NarrativeReveal";
import { NazeeraQuiz } from "./components/NazeeraQuiz";
import { PetalGame } from "./components/PetalGame";

const LOVE_NOTES = [
  {
    label: "Your smile",
    title: "Your smile changes the whole day",
    text: "It has this soft magic to it. One look from you and the world feels calmer, sweeter, and a lot more beautiful.",
  },
  {
    label: "Your voice",
    title: "Your voice feels like home",
    text: "Even the smallest conversation with you stays with me. Your words turn ordinary moments into my favorite memories.",
  },
  {
    label: "Your heart",
    title: "Your heart is my favorite place",
    text: "The way you care, love, and make things feel warm is exactly why you mean so much to me, Nazeera.",
  },
];

export default function Home() {
  const [selectedNote, setSelectedNote] = useState(LOVE_NOTES[0]);
  const [gameWon, setGameWon] = useState(false);

  return (
    <main className="page-shell">
      <section className="story-section hero-section">
        <NarrativeReveal direction="up">
          <div className="story-text hero-stack">
            <p className="eyebrow">A little romantic surprise for Nazeera</p>
            <h1>For the girl who makes my heart softer, louder, and happier.</h1>
            <p className="hero-lede">
              Scroll slowly, tap the little moments, win the flower game, and save the
              final card for the sweetest ending.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <motion.div
            className="hero-badge-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {["Made with love", "Best viewed slowly", "Final surprise locked"].map((item) => (
              <motion.span
                key={item}
                className="hero-badge"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="left">
          <div className="story-text">
            <p className="eyebrow">A few honest things</p>
            <h2>You feel like the soft part of every day.</h2>
            <p>
              The random talks, the little laughs, the way your presence turns normal
              moments into something I want to keep forever... that is what makes you so
              unforgettable to me.
            </p>
            <p>
              If love had a gentle shape, I think it would look a lot like you.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="right" delay={0.2}>
          <div className="love-note-panel">
            <p className="love-note-kicker">Tap a reason</p>
            <div className="love-note-tabs" role="tablist" aria-label="Romantic notes">
              {LOVE_NOTES.map((note) => (
                <motion.button
                  key={note.label}
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ y: -2 }}
                  className={`love-note-tab${
                    selectedNote.label === note.label ? " active" : ""
                  }`}
                  onClick={() => setSelectedNote(note)}
                >
                  {note.label}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNote.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="love-note-card"
              >
                <h3>{selectedNote.title}</h3>
                <p>{selectedNote.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Mini memory check</p>
            <h2>Let me see if you know just how much you are loved.</h2>
            <p>
              This part is tiny, cute, and easy. Consider it a warm-up before the final
              surprise.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="quiz-container-wrapper">
            <NazeeraQuiz />
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Unlock the last card</p>
            <h2>Catch the flowers, my love.</h2>
            <p>
              Reach 20 points and the final card opens for you. I saved only one card for
              the end, because some feelings deserve their own perfect moment.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="game-container-wrapper">
            <PetalGame onComplete={() => setGameWon(true)} />
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section finale">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">The last and only card</p>
            <h2>The sweetest part waits right here.</h2>
            <p>
              {gameWon
                ? "You won, and now this last little piece of my heart is ready for you."
                : "Win the flower game first, and this final romantic card will unlock for you."}
            </p>
          </div>
        </NarrativeReveal>

        <AnimatePresence mode="wait">
          {gameWon ? (
            <motion.div
              key="open-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="final-card-shell"
            >
              <div className="scene-panel">
                <BouquetScene
                  variant="pink"
                  title="My heart is yours"
                  message="Every soft thing I feel becomes a flower when it reaches you."
                  image="/bouquet-illustration.svg"
                />
              </div>

              <div className="final-note">
                <p>
                  Nazeera, if I could wrap affection into something you could hold, it
                  would look like this: gentle, full of color, and opening only for you.
                </p>
                <p className="highlight final-line">
                  You are my favorite feeling, my prettiest thought, and the most romantic
                  part of my world.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="locked-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="locked-card"
            >
              <div className="locked-card-icon">🔒🌹</div>
              <h3>Your final card is waiting</h3>
              <p>
                Catch enough flowers above and come back here. The bouquet will bloom when
                the card opens.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="site-footer">Created with love for Nazeera</footer>
    </main>
  );
}
