"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

const notes = [
  "I know I should have shown up better.",
  "You are deeply important to me.",
  "I will come and meet you as soon as possible.",
];

const flowers = ["🌸", "🌷", "🌼", "🪻", "🌹", "💮", "🌺", "🌻"];
const stickerChoices = ["🥺", "💗", "🌸", "✨"];
const secretMessages = [
  "I miss your smile more than I can explain.",
  "You deserve effort that feels calm, warm, and real.",
  "I am looking forward to meeting you very soon.",
];
const celebrationIcons = ["💖", "✨", "💘", "💕", "🌹", "💞"];
const convinceSteps = [
  "I know I may have annoyed you, but I am still asking from my heart.",
  "Please give me one little chance to make things softer between us.",
  "I really miss our connection, and I promise to do better.",
];

type Bloom = {
  id: number;
  x: string;
  y: string;
  driftX: string;
  driftY: string;
  delay: string;
  duration: string;
  rotate: string;
  icon: string;
};

type Spark = {
  id: number;
  x: string;
  y: string;
  driftX: string;
  driftY: string;
  delay: string;
  duration: string;
  rotate: string;
  icon: string;
};

export default function Home() {
  const [blooms, setBlooms] = useState<Bloom[]>([]);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [forgiveCount, setForgiveCount] = useState(0);
  const [activeSticker, setActiveSticker] = useState("🥺");
  const [messageIndex, setMessageIndex] = useState(0);
  const [showBouquet, setShowBouquet] = useState(false);
  const [celebrationMode, setCelebrationMode] = useState(false);
  const [forgiveAnswer, setForgiveAnswer] = useState<"waiting" | "thinking" | "yes">(
    "waiting",
  );
  const [convinceStep, setConvinceStep] = useState(0);
  const [showConvinceFlow, setShowConvinceFlow] = useState(false);

  const releaseFlowers = () => {
    setShowBouquet(false);

    const sides = ["top", "right", "bottom", "left"] as const;
    const batch = Array.from({ length: 28 }, (_, index) => {
      const side = sides[index % sides.length];
      const base = {
        id: Date.now() + index,
        delay: `${Math.random() * 0.18}s`,
        duration: `${2.9 + Math.random() * 1.1}s`,
        rotate: `${-120 + Math.random() * 240}deg`,
        icon: flowers[Math.floor(Math.random() * flowers.length)],
      };

      if (side === "top") {
        return {
          ...base,
          x: `${6 + Math.random() * 88}%`,
          y: "-14%",
          driftX: `${-140 + Math.random() * 280}px`,
          driftY: `${95 + Math.random() * 30}vh`,
        };
      }

      if (side === "bottom") {
        return {
          ...base,
          x: `${6 + Math.random() * 88}%`,
          y: "112%",
          driftX: `${-140 + Math.random() * 280}px`,
          driftY: `${-95 - Math.random() * 26}vh`,
        };
      }

      if (side === "left") {
        return {
          ...base,
          x: "-12%",
          y: `${10 + Math.random() * 78}%`,
          driftX: `${95 + Math.random() * 26}vw`,
          driftY: `${-140 + Math.random() * 280}px`,
        };
      }

      return {
        ...base,
        x: "112%",
        y: `${10 + Math.random() * 78}%`,
        driftX: `${-95 - Math.random() * 26}vw`,
        driftY: `${-140 + Math.random() * 280}px`,
      };
    });

    setBlooms((current) => [...current, ...batch]);

    window.setTimeout(() => {
      setBlooms((current) =>
        current.filter((bloom) => !batch.some((item) => item.id === bloom.id)),
      );
      setShowBouquet(true);
    }, 3200);

    window.setTimeout(() => {
      setShowBouquet(false);
    }, 7600);
  };

  const launchCelebration = () => {
    setCelebrationMode(true);

    const batch = Array.from({ length: 26 }, (_, index) => ({
      id: Date.now() + index,
      x: `${8 + Math.random() * 84}%`,
      y: `${12 + Math.random() * 72}%`,
      driftX: `${-120 + Math.random() * 240}px`,
      driftY: `${-140 + Math.random() * 280}px`,
      delay: `${Math.random() * 0.18}s`,
      duration: `${1.8 + Math.random() * 1.2}s`,
      rotate: `${-90 + Math.random() * 180}deg`,
      icon: celebrationIcons[Math.floor(Math.random() * celebrationIcons.length)],
    }));

    setSparks((current) => [...current, ...batch]);

    window.setTimeout(() => {
      setSparks((current) =>
        current.filter((spark) => !batch.some((item) => item.id === spark.id)),
      );
      setCelebrationMode(false);
    }, 2600);
  };

  const handleForgiveYes = () => {
    if (forgiveAnswer === "waiting") {
      setForgiveAnswer("thinking");
      return;
    }

    setForgiveAnswer("yes");
    setShowConvinceFlow(false);
    releaseFlowers();
    launchCelebration();
  };

  const handleNoClick = () => {
    setShowConvinceFlow(true);
    setConvinceStep((current) =>
      current < convinceSteps.length ? current + 1 : current,
    );
    setMessageIndex((current) => (current + 1) % secretMessages.length);
    setActiveSticker("💗");
  };

  return (
    <main className="page-shell">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="grid-overlay" />

      <section className={`hero-card${celebrationMode ? " is-celebrating" : ""}`}>
        <div className="top-row">
          <div className="badge">Made only for Nazeera</div>
          <div className="mini-bubble" aria-live="polite">
            {activeSticker}
          </div>
        </div>

        <p className="intro">A softer, truer apology from my heart</p>

        <h1>
          Nazeera,
          <br />
          I&apos;m truly sorry.
        </h1>

        <p className="lead">
          I never want my distance, delays, or mistakes to make you feel less
          loved. You deserve gentle effort, honest care, and someone who shows
          up for you better. I miss you, and I will come to meet you as soon as
          possible.
        </p>

        <div className="note-grid">
          {notes.map((note) => (
            <article className="note-card" key={note}>
              <span className="note-dot" />
              <p>{note}</p>
            </article>
          ))}
        </div>

        <section className="play-zone" aria-label="Playful interactions">
          <article className="play-card">
            <p className="play-label">Pick a sticker for this apology</p>
            <div className="sticker-row">
              {stickerChoices.map((sticker) => (
                <button
                  key={sticker}
                  className={`sticker-button${
                    activeSticker === sticker ? " is-active" : ""
                  }`}
                  onClick={() => setActiveSticker(sticker)}
                  type="button"
                >
                  {sticker}
                </button>
              ))}
            </div>
          </article>

          <article className="play-card">
            <p className="play-label">Tap to send me one tiny bit of hope</p>
            <button
              className="forgive-button"
              onClick={() => {
                setForgiveCount((count) => count + 1);
                launchCelebration();
              }}
              type="button"
            >
              Send a little hope
            </button>
            <p className="counter-text">
              Hope meter: <strong>{forgiveCount}</strong>
            </p>
          </article>
        </section>

        <section className="decision-card">
          <div>
            <p className="play-label">One tiny game for you</p>
            <h2>
              {showConvinceFlow && convinceStep >= convinceSteps.length
                ? "Will you unblock me please?"
                : "Will you unblock me from all the sites please??"}
            </h2>
          </div>
          {showConvinceFlow ? (
            <p className="convince-text">
              {convinceStep >= convinceSteps.length
                ? "I am asking again very gently now."
                : convinceSteps[convinceStep - 1]}
            </p>
          ) : null}
          <div className="decision-actions">
            <button
              className={`yes-button${forgiveAnswer === "thinking" ? " is-shy" : ""}`}
              onClick={handleForgiveYes}
              type="button"
            >
              {forgiveAnswer === "waiting" && !showConvinceFlow
                ? "Maybe yes"
                : forgiveAnswer === "thinking"
                  ? "Okay... yes"
                  : "Yay, yes"}
            </button>
            <button
              className="secondary-button"
              onClick={handleNoClick}
              type="button"
            >
              No
            </button>
          </div>
        </section>

        <div className="letter">
          <p>
            If I hurt you, I am genuinely sorry. This page cannot fix everything
            by itself, but it carries something real from me: love, regret, and
            the promise that I want to make things right.
          </p>
          <p>
            Please keep this as a little reminder that you are special to me,
            and that seeing you soon is not just a thought, it is my intention.
          </p>
        </div>

        <section className="secret-card">
          <div>
            <p className="play-label">Tap for a sweet little note</p>
            <h2>Hidden message</h2>
          </div>
          <p className="secret-text">{secretMessages[messageIndex]}</p>
          <button
            className="secondary-button"
            onClick={() =>
              setMessageIndex((current) => (current + 1) % secretMessages.length)
            }
            type="button"
          >
            Show another note
          </button>
        </section>

        <div className="actions">
          <button className="flower-button" onClick={releaseFlowers} type="button">
            Tap for flowers
          </button>
          <p className="button-note">
            Every click sends a little garden to you.
          </p>
        </div>

        <footer className="signoff">
          <span>With love, regret, and hope,</span>
          <strong>Yours</strong>
        </footer>
      </section>

      <div className="flower-layer" aria-hidden="true">
        {blooms.map((bloom) => (
          <span
            className="flower"
            key={bloom.id}
            style={
              {
                left: bloom.x,
                top: bloom.y,
                animationDelay: bloom.delay,
                animationDuration: bloom.duration,
                "--drift-x": bloom.driftX,
                "--drift-y": bloom.driftY,
                "--flower-rotate": bloom.rotate,
              } as CSSProperties
            }
          >
            {bloom.icon}
          </span>
        ))}
      </div>

      <div className="spark-layer" aria-hidden="true">
        {sparks.map((spark) => (
          <span
            className="spark"
            key={spark.id}
            style={
              {
                left: spark.x,
                top: spark.y,
                animationDelay: spark.delay,
                animationDuration: spark.duration,
                "--drift-x": spark.driftX,
                "--drift-y": spark.driftY,
                "--flower-rotate": spark.rotate,
              } as CSSProperties
            }
          >
            {spark.icon}
          </span>
        ))}
      </div>

      {showBouquet ? (
        <div className="bouquet-wrap" aria-hidden="true">
          <div className="bouquet-scene">
            <div className="bouquet">
            <div className="bouquet-paper left" />
            <div className="bouquet-paper right" />
            <div className="rose rose-one">🌹</div>
            <div className="rose rose-two">🌹</div>
            <div className="rose rose-three">🌹</div>
            <div className="rose rose-four">🌹</div>
            <div className="rose rose-five">🌹</div>
            <div className="stem stem-one" />
            <div className="stem stem-two" />
            <div className="stem stem-three" />
            <div className="stem stem-four" />
            <div className="stem stem-five" />
            <div className="bouquet-ribbon" />
          </div>
            {forgiveAnswer === "yes" ? (
              <p className="bouquet-thanks">Thank you nazu 💖</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </main>
  );
}
