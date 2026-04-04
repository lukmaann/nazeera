"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const TRACKS = Array.from({ length: 8 }, (_, index) => ({
  title: `Song ${index + 1}`,
  sources: [
    `/songs/song${index + 1}.mp3`,
    `/songs/song${index + 1}.m4a`,
    `/songs/song${index + 1}.mp4`,
    `/songs/song${index + 1}.wav`,
  ],
}));

export function RomanticPlaylist() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [readyTracks, setReadyTracks] = useState<Record<number, boolean>>({});

  const currentTrack = TRACKS[trackIndex];
  const currentSource = useMemo(
    () => currentTrack.sources[sourceIndex] ?? currentTrack.sources[0],
    [currentTrack.sources, sourceIndex]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [currentSource, isPlaying]);

  useEffect(() => {
    return () => {
      window.dispatchEvent(new CustomEvent("romance-playlist-stop"));
    };
  }, []);

  const goToTrack = (nextIndex: number) => {
    setTrackIndex((nextIndex + TRACKS.length) % TRACKS.length);
    setSourceIndex(0);
  };

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent("romance-playlist-stop"));
      return;
    }

    try {
      window.dispatchEvent(new CustomEvent("romance-playlist-start"));
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent("romance-playlist-stop"));
    }
  };

  const handleEnded = () => {
    goToTrack(trackIndex + 1);
    setIsPlaying(true);
  };

  const handleCanPlay = () => {
    setReadyTracks((prev) => ({ ...prev, [trackIndex]: true }));
  };

  const handleError = () => {
    if (sourceIndex < currentTrack.sources.length - 1) {
      setSourceIndex((prev) => prev + 1);
      return;
    }

    goToTrack(trackIndex + 1);
  };

  return (
    <div className="playlist-card">
      <p className="playlist-kicker">A little playlist for you</p>
      <h3>Wear headphones before you press play. 🎧</h3>
      <p>
        I made this tiny player so your songs can play one by one while she reads the
        sweetest part.
      </p>

      <div className="playlist-now">
        <span className="playlist-label">Now ready</span>
        <strong>{currentTrack.title}</strong>
      </div>

      <div className="playlist-controls">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="playlist-button secondary"
          onClick={() => goToTrack(trackIndex - 1)}
          type="button"
        >
          Prev
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="playlist-button primary"
          onClick={handleToggle}
          type="button"
        >
          {isPlaying ? "Pause Songs" : "Play Songs"}
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="playlist-button secondary"
          onClick={() => goToTrack(trackIndex + 1)}
          type="button"
        >
          Next
        </motion.button>
      </div>

      <div className="playlist-track-list">
        {TRACKS.slice(0, 4).map((track, index) => (
          <div
            key={track.title}
            className={`playlist-track${trackIndex === index ? " active" : ""}${
              readyTracks[index] ? " ready" : ""
            }`}
          >
            <span>{track.title}</span>
            <span>{readyTracks[index] ? "ready" : "..."}</span>
          </div>
        ))}
      </div>

      <audio
        ref={audioRef}
        preload="metadata"
        onEnded={handleEnded}
        onCanPlay={handleCanPlay}
        onError={handleError}
      >
        <source src={currentSource} />
      </audio>
    </div>
  );
}
