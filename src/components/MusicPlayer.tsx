"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

interface MusicPlayerProps {
  /** Only shown after the envelope opens, never auto-plays before user interaction */
  visible: boolean;
}

export function MusicPlayer({ visible }: MusicPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const clearFade = () => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  };

  useEffect(() => {
    const audio = new Audio(weddingConfig.music.src);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      clearFade();
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeVolumeTo = (target: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();

    const step = 0.04;
    fadeRef.current = window.setInterval(() => {
      if (!audioRef.current) {
        clearFade();
        return;
      }
      const current = audioRef.current.volume;
      if (Math.abs(current - target) <= step) {
        audioRef.current.volume = target;
        clearFade();
        onDone?.();
        return;
      }
      audioRef.current.volume = Math.max(
        0,
        Math.min(1, current + (target > current ? step : -step))
      );
    }, 40);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setIsPlaying(false);
      fadeVolumeTo(0, () => {
        audio.pause();
      });
    } else {
      try {
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
        fadeVolumeTo(0.45);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (audio) audio.muted = next;
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex items-center gap-1.5 sm:bottom-7 sm:right-7"
    >
      <div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className="flex items-center rounded-full border border-champagne/45 bg-ivory/90 p-1.5 shadow-[0_12px_30px_-10px_rgba(61,18,28,0.28)] backdrop-blur-md"
      >
        {/* Expandable track label on desktop */}
        <div
          className={`hidden overflow-hidden transition-all duration-300 sm:flex sm:items-center ${
            expanded || isPlaying ? "max-w-[180px] pl-3 pr-2 opacity-100" : "max-w-0 opacity-0"
          }`}
        >
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium uppercase tracking-[0.2em] text-burgundy">
              {weddingConfig.music.title}
            </p>
            <p className="truncate font-serif text-xs italic text-ink-muted">
              {isPlaying ? "Playing softly" : weddingConfig.music.artist}
            </p>
          </div>
          {isPlaying && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute music" : "Mute music"}
              className="ml-2 cursor-pointer rounded-full p-1 text-ink-muted transition hover:text-burgundy"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Main Play / Pause Toggle */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          className="relative flex h-11 w-11 cursor-pointer items-center justify-center touch-manipulation rounded-full bg-burgundy text-champagne-light transition hover:bg-burgundy-soft active:scale-95 sm:h-10 sm:w-10"
        >
          {isPlaying && !prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border border-champagne/70"
            />
          )}
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <div className="relative flex items-center justify-center">
              <Music className="h-4 w-4" />
              <span className="sr-only">
                <Play className="h-3 w-3" />
              </span>
            </div>
          )}
        </button>
      </div>
    </motion.div>
  );
}
