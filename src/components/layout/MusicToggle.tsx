"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

/**
 * Optional ambient background audio toggle. No audio file ships by
 * default (to keep the repo lightweight and avoid licensing issues) —
 * drop a royalty-free ambient track at /public/audio/ambient.mp3 and it
 * will be picked up automatically. If the file is missing, the control
 * still renders but simply no-ops, so the UI never breaks.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio("/audio/ambient.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.25;
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      // Autoplay restrictions or missing file — fail silently.
      setPlaying(false);
    }
  };

  return (
    <button
      onClick={toggle}
      data-cursor-hover
      aria-label={playing ? "Mute background music" : "Play background music"}
      title={playing ? "Mute ambient music" : "Play ambient music"}
      className="flex h-9 w-9 items-center justify-center rounded-full glass hover:border-accent/60 transition-colors"
    >
      {playing ? (
        <Music size={16} className="text-accent" />
      ) : (
        <VolumeX size={16} className="text-muted" />
      )}
    </button>
  );
}
