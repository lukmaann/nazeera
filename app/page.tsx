"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { CSSProperties } from "react";
import { useState } from "react";
import { BouquetScene } from "./components/BouquetScene";
import { NarrativeReveal } from "./components/NarrativeReveal";
import { PetalGame } from "./components/PetalGame";
import { RomanticMiniGames } from "./components/RomanticMiniGames";
import { RomanticMusic } from "./components/RomanticMusic";
import { RomanticPlaylist } from "./components/RomanticPlaylist";

const PETAL_TRAILS = [
  { left: "6%", duration: "15s", delay: "0s" },
  { left: "16%", duration: "18s", delay: "3s" },
  { left: "28%", duration: "14s", delay: "1s" },
  { left: "41%", duration: "20s", delay: "5s" },
  { left: "58%", duration: "16s", delay: "2s" },
  { left: "71%", duration: "19s", delay: "6s" },
  { left: "84%", duration: "15s", delay: "4s" },
  { left: "92%", duration: "17s", delay: "7s" },
];

const LOVE_DETAILS = [
  {
    label: "Your smile",
    title: "That smile is the first thing that wins me every time",
    text: "It is soft, warm, and dangerous in the sweetest way because one smile from you can fix an entire day.",
  },
  {
    label: "Your voice",
    title: "Your voice feels like peace I can hear",
    text: "Even simple conversations stay with me. You make ordinary words feel gentle, close, and unforgettable.",
  },
  {
    label: "Your way",
    title: "The way you exist makes life lighter",
    text: "You make silence comfortable, moments softer, and my heart calmer without even trying.",
  },
];

const FINAL_CHOICES = [
  "This made me smile 😊",
  "Everything did ❤️",
];

export default function Home() {
  const [selectedNote, setSelectedNote] = useState(LOVE_DETAILS[0]);
  const [gameWon, setGameWon] = useState(false);
  const [miniGamesWon, setMiniGamesWon] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState("");
  const [answer, setAnswer] = useState("");

  const rewardUnlocked = gameWon && miniGamesWon;
  const finalUnlocked = rewardUnlocked && (selectedReaction.length > 0 || answer.trim().length > 2);

  return (
    <main className="page-shell">
      <RomanticMusic />

      <div className="petal-veil" aria-hidden="true">
        {PETAL_TRAILS.map((petal, index) => (
          <span
            key={petal.left}
            className={`falling-petal petal-${(index % 3) + 1}`}
            style={
              {
                left: petal.left,
                animationDuration: petal.duration,
                animationDelay: petal.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <section className="story-section hero-section">
        <NarrativeReveal direction="up">
          <div className="story-text hero-stack">
            <p className="eyebrow">Just for Nazeera</p>
            <motion.h1
              animate={{ scale: [1, 1.018, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              Hey Nazeera,
              <br />
              this is not just a website.
            </motion.h1>
            <p className="hero-lede">
              It is something I made just for you, with a little softness, a little drama,
              and a lot of heart.
            </p>
            <p className="hero-lede highlight">Scroll slowly, okay? 👇</p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.25}>
          <div className="hero-badge-row">
            <span className="hero-badge">Soft petals</span>
            <span className="hero-badge">Slow story</span>
            <span className="hero-badge">Romantic ending</span>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Wait a second</p>
            <h2>Before you scroll more, smile once for me.</h2>
            <div className="line-stack">
              <p>Yeah... that smile? 😊</p>
              <p>That is exactly what I like the most about you.</p>
            </div>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="floating-heart-row" aria-hidden="true">
            <span>💖</span>
            <span>💕</span>
            <span>💛</span>
            <span>💖</span>
            <span>💕</span>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section glow-section">
        <NarrativeReveal direction="left">
          <div className="story-text">
            <p className="eyebrow">Why you are special</p>
            <h2>Out of everyone, somehow, I found you.</h2>
            <div className="line-stack">
              <p>And I do not think you fully understand this yet...</p>
              <p>You are not just someone I like.</p>
              <p>You are someone who changed my days.</p>
              <p>You made normal days feel special.</p>
              <p>You made silence feel comfortable.</p>
              <p>You made me happier.</p>
            </div>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="right" delay={0.2}>
          <div className="sparkle-panel">
            <span className="sparkle-dot dot-a" />
            <span className="sparkle-dot dot-b" />
            <span className="sparkle-dot dot-c" />
            <p>
              Some people arrive quietly and still manage to become the brightest part of
              life. That is what you feel like to me.
            </p>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">What I love about you</p>
            <h2>Some things about you stay with me all day.</h2>
            <div className="line-stack">
              <p>I like your smile.</p>
              <p>I like your voice.</p>
              <p>I like the way you talk.</p>
              <p>But more than that...</p>
              <p>I like how you make me feel: calm, happy, and understood.</p>
              <p className="highlight">And honestly, that is rare.</p>
            </div>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="love-note-panel">
            <p className="love-note-kicker">Tap each little reason</p>
            <div className="love-note-tabs" role="tablist" aria-label="Things I love about you">
              {LOVE_DETAILS.map((note) => (
                <motion.button
                  key={note.label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`love-note-tab${selectedNote.label === note.label ? " active" : ""}`}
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

      <section className="story-section peak-section">
        <NarrativeReveal direction="up">
          <div className="story-text peak-text">
            <p className="eyebrow">If I say it in one line</p>
            <h2>You are my peace.</h2>
            <div className="line-stack">
              <p>Not noise. Not chaos.</p>
              <p>Just peace. ❤️</p>
              <p>And I really do not want to lose that.</p>
            </div>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Future feeling</p>
            <h2>I do not know everything the future holds.</h2>
            <div className="line-stack">
              <p>But I know one thing.</p>
              <p>I want you in it.</p>
              <p>Not just for little moments.</p>
              <p>For a long time. 💛</p>
            </div>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.25}>
          <div className="future-orbits" aria-hidden="true">
            <span>Us</span>
            <span>Hope</span>
            <span>Soft days</span>
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Unlock the reward</p>
            <h2>Catch the flowers for the final surprise.</h2>
            <p>
              Win the little flower game and the last romantic card opens only for you.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="game-container-wrapper">
            <PetalGame onComplete={() => setGameWon(true)} />
          </div>
        </NarrativeReveal>
      </section>

      <section className="story-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">One more tiny game</p>
            <h2>One last playful stop before the final card.</h2>
            <p>
              Fill the little heart meter and I will unlock the prettiest part of the
              ending for you.
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <RomanticMiniGames onComplete={() => setMiniGamesWon(true)} />
        </NarrativeReveal>
      </section>

      <section className="story-section finale">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">The reward</p>
            <h2>The sweetest part is right here.</h2>
            <p>
              {rewardUnlocked
                ? "You unlocked it. Open the card and let the bouquet bloom."
                : gameWon
                  ? "The flowers are done. Fill the heart meter too, then this final card opens."
                  : "Win the flower game first and this final card will unlock here."}
            </p>
          </div>
        </NarrativeReveal>

        <AnimatePresence mode="wait">
          {rewardUnlocked ? (
            <motion.div
              key="final-card"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="final-card-shell"
            >
              <div className="scene-panel">
                <BouquetScene
                  variant="pink"
                  title="For my peace"
                  message="Every flower inside this card is just another way of saying you matter to me."
                  image="/bouquet-illustration.svg"
                />
              </div>

              <div className="final-note">
                <p>
                  If I could hand you one feeling and let you keep it forever, it would be
                  the way my heart softens when it thinks of you.
                </p>
                <p className="highlight final-line">
                  You are not just special to me. You feel like home in the middle of a
                  noisy world.
                </p>
              </div>

              <RomanticPlaylist />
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
                {gameWon
                  ? "The flower game is done. Fill the heart meter above and come back."
                  : "Catch enough flowers first, then fill the heart meter above. The bouquet opens with the card."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="story-section question-section">
        <NarrativeReveal direction="up">
          <div className="story-text">
            <p className="eyebrow">Last thing</p>
            <h2>Which part made you smile the most?</h2>
            <p>
              If you really read everything, tell me the part that stayed in your heart. 💛
            </p>
          </div>
        </NarrativeReveal>

        <NarrativeReveal direction="up" delay={0.2}>
          <div className="question-card">
            <div className="reaction-row">
              {FINAL_CHOICES.map((choice) => (
                <motion.button
                  key={choice}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`reaction-button${selectedReaction === choice ? " active" : ""}`}
                  onClick={() => setSelectedReaction(choice)}
                >
                  {choice}
                </motion.button>
              ))}
            </div>

            <textarea
              className="final-input"
              placeholder="Tell me here..."
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />

            <AnimatePresence>
              {finalUnlocked && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="answer-response"
                >
                  <h3>I am keeping that answer in my heart. ❤️</h3>
                  <p>
                    Thank you for reading all the way through, pretty girl. You made this
                    whole page worth building.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </NarrativeReveal>
      </section>
    </main>
  );
}
