"use client";

// AmbientAudio — a discreet toggle button in the top-right corner.
// Audio is OFF by default (autoplay is blocked by browsers anyway).
// The user clicks to enable it, then can toggle on/off freely.
//
// To add your own audio: drop an .mp3 or .ogg file into /public/audio/
// and update the src below. Free dungeon/cave ambience tracks are available
// on freesound.org — search "dungeon ambience loop".

import { useEffect, useRef, useState } from "react";

export default function AmbientAudio() {
  // Tracks whether the audio is currently playing
  const [isPlaying, setIsPlaying] = useState(false);

  // useRef holds the audio element without causing re-renders on every tick
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Create the audio element once on mount
  useEffect(() => {
    const audio = new Audio("/audio/ambience.mp3");
    audio.loop = true; // Keep looping the track
    audio.volume = 0.25; // Quiet enough to not be intrusive
    audioRef.current = audio;

    // Clean up when the component unmounts (e.g. page close)
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Toggle play/pause whenever isPlaying state changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      // play() returns a Promise — we catch errors silently
      // (browsers may still block autoplay on first interaction)
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleToggle = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    // Fixed to top-right, above the CRT scanline overlay (z-index 9998)
    <div className="fixed top-4 right-4 z-[9998]">
      <button
        onClick={handleToggle}
        aria-label={isPlaying ? "Mute ambient audio" : "Play ambient audio"}
        title={isPlaying ? "Mute ambience" : "Play ambience"}
        className="font-terminal text-sm px-3 py-1 border transition-colors duration-150"
        style={{
          borderColor: isPlaying ? "var(--amber-bright)" : "var(--amber-dim)",
          color: isPlaying ? "var(--amber-bright)" : "var(--amber-dim)",
          backgroundColor: "var(--bg-deep)",
        }}
      >
        {/* Simple ASCII-style icon — no external icon library needed */}
        {isPlaying ? "♪ ON" : "♪ OFF"}
      </button>
    </div>
  );
}
