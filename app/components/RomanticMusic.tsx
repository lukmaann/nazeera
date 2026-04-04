"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type MusicState = "idle" | "playing" | "paused";

export function RomanticMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userStartedRef = useRef(false);
  const [state, setState] = useState<MusicState>("idle");
  const [playlistActive, setPlaylistActive] = useState(false);

  useEffect(() => {
    const tryStart = async () => {
      if (userStartedRef.current || playlistActive) return;
      userStartedRef.current = true;
      await playBackground();
    };

    const handlePlaylistStart = async () => {
      setPlaylistActive(true);
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      setState("paused");
    };

    const handlePlaylistStop = async () => {
      setPlaylistActive(false);
      if (userStartedRef.current) {
        await playBackground();
      }
    };

    window.addEventListener("pointerdown", tryStart, { once: true });
    window.addEventListener("keydown", tryStart, { once: true });
    window.addEventListener("romance-playlist-start", handlePlaylistStart as EventListener);
    window.addEventListener("romance-playlist-stop", handlePlaylistStop as EventListener);

    return () => {
      window.removeEventListener("pointerdown", tryStart);
      window.removeEventListener("keydown", tryStart);
      window.removeEventListener("romance-playlist-start", handlePlaylistStart as EventListener);
      window.removeEventListener("romance-playlist-stop", handlePlaylistStop as EventListener);
    };
  }, [playlistActive]);

  const playBackground = async () => {
    const audio = audioRef.current;
    if (!audio || playlistActive) return;

    try {
      audio.volume = 0.38;
      await audio.play();
      setState("playing");
    } catch {
      setState("idle");
    }
  };

  const pauseBackground = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setState("paused");
  };

  const toggleMusic = async () => {
    if (playlistActive) return;

    if (state === "playing") {
      pauseBackground();
      return;
    }

    userStartedRef.current = true;
    await playBackground();
  };

  return (
    <>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={`music-toggle${state === "playing" ? " is-playing" : ""}${
          playlistActive ? " is-disabled" : ""
        }`}
        onClick={toggleMusic}
        aria-label={
          playlistActive
            ? "Background music paused while playlist songs are playing"
            : state === "playing"
              ? "Pause background music"
              : "Play background music"
        }
        type="button"
      >
        <span className="music-toggle-icon">{state === "playing" ? "♫" : "♪"}</span>
        <span className="music-toggle-text">
          {playlistActive
            ? "Playlist Playing"
            : state === "playing"
              ? "Main Song On"
              : state === "paused"
                ? "Resume Main Song"
                : "Play Main Song"}
        </span>
      </motion.button>

      <audio ref={audioRef} src="/songs/main.mp3" loop preload="auto" />
    </>
  );
}
