"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import {
  BotanicalCorner,
  GoldSparkle,
  LotusDivider,
  PetalSvg,
} from "./BotanicalOrnaments";

interface EnvelopeOpeningProps {
  onComplete: () => void;
  onStartOpen?: () => void;
}

const PETAL_BURST = [
  { id: 1, x: -240, y: -180, r: -145, d: 0.05, s: 0.9, c: "text-blush-deep/80" },
  { id: 2, x: -165, y: -230, r: 95, d: 0.08, s: 0.72, c: "text-blush/90" },
  { id: 3, x: -85, y: -260, r: -60, d: 0.04, s: 1.0, c: "text-burgundy/40" },
  { id: 4, x: 40, y: -255, r: 130, d: 0.06, s: 0.85, c: "text-blush-deep/85" },
  { id: 5, x: 140, y: -225, r: -115, d: 0.1, s: 0.75, c: "text-blush/95" },
  { id: 6, x: 235, y: -165, r: 165, d: 0.07, s: 0.95, c: "text-burgundy/35" },
  { id: 7, x: -275, y: -60, r: -85, d: 0.12, s: 0.7, c: "text-blush/85" },
  { id: 8, x: 270, y: -45, r: 110, d: 0.11, s: 0.8, c: "text-blush-deep/75" },
  { id: 9, x: -195, y: 120, r: 175, d: 0.14, s: 0.68, c: "text-blush-deep/65" },
  { id: 10, x: 205, y: 130, r: -155, d: 0.13, s: 0.76, c: "text-blush/80" },
  { id: 11, x: -120, y: -140, r: 220, d: 0.09, s: 0.62, c: "text-burgundy/30" },
  { id: 12, x: 115, y: -150, r: -200, d: 0.03, s: 0.68, c: "text-blush-deep/80" },
];

const GOLD_SPARKLES = [
  { id: 1, x: -150, y: -135, d: 0.02, s: 0.85 },
  { id: 2, x: 160, y: -125, d: 0.06, s: 0.9 },
  { id: 3, x: -75, y: -195, d: 0.08, s: 0.6 },
  { id: 4, x: 80, y: -205, d: 0.04, s: 0.75 },
  { id: 5, x: -210, y: -35, d: 0.1, s: 0.65 },
  { id: 6, x: 215, y: -30, d: 0.12, s: 0.7 },
  { id: 7, x: 0, y: -240, d: 0.05, s: 1.0 },
  { id: 8, x: -30, y: -115, d: 0.09, s: 0.55 },
  { id: 9, x: 42, y: -120, d: 0.11, s: 0.6 },
];

type Phase = "closed" | "opening" | "exiting";

export function EnvelopeOpening({
  onComplete,
  onStartOpen,
}: EnvelopeOpeningProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Lock body scroll while the full-screen envelope is visible
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimers();
    };
  }, []);

  const handleOpen = () => {
    if (phase !== "closed") return;
    onStartOpen?.();

    if (prefersReducedMotion) {
      setPhase("exiting");
      timersRef.current.push(window.setTimeout(onComplete, 420));
      return;
    }

    setPhase("opening");
    timersRef.current.push(window.setTimeout(() => setPhase("exiting"), 1350));
    timersRef.current.push(window.setTimeout(onComplete, 1850));
  };

  const handleSkip = () => {
    clearTimers();
    onStartOpen?.();
    onComplete();
  };

  const isOpening = phase === "opening" || phase === "exiting";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === "exiting" ? 0 : 1,
        scale: phase === "exiting" && !prefersReducedMotion ? 1.04 : 1,
      }}
      transition={{ duration: prefersReducedMotion ? 0.35 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[90] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden overscroll-none bg-gradient-to-b from-[#f8f1e8] via-[#f5ebe1] to-[#ecdfd3] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(3.5rem,env(safe-area-inset-top))] sm:py-8"
    >
      {/* Ambient soft radial warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,252,247,0.92)_0%,rgba(236,216,210,0.38)_52%,rgba(91,30,43,0.14)_100%)]"
      />

      {/* Fine double cotton-frame border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-6 rounded-[6px] border border-champagne/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-[4px] border border-champagne/15"
      />

      {/* Botanical corners */}
      <BotanicalCorner className="absolute -left-2 -top-2 h-32 w-32 text-champagne/55 sm:h-48 sm:w-48" />
      <BotanicalCorner
        flipX
        className="absolute -right-2 -top-2 h-32 w-32 text-champagne/55 sm:h-48 sm:w-48"
      />
      <BotanicalCorner
        flipY
        className="absolute -bottom-2 -left-2 h-32 w-32 text-burgundy/25 sm:h-48 sm:w-48"
      />
      <BotanicalCorner
        flipX
        flipY
        className="absolute -bottom-2 -right-2 h-32 w-32 text-burgundy/25 sm:h-48 sm:w-48"
      />

      {/* Subtle skip control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-20 inline-flex min-h-[38px] cursor-pointer items-center touch-manipulation rounded-full border border-champagne/40 bg-ivory/85 px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-muted backdrop-blur-sm transition hover:border-burgundy/40 hover:text-burgundy sm:right-8 sm:top-8"
      >
        {weddingConfig.envelope.skipLabel}
      </button>

      {/* Top invitation heading */}
      <motion.div
        animate={{
          opacity: phase === "opening" ? 0.15 : phase === "exiting" ? 0 : 1,
          y: isOpening ? -16 : 0,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-6 px-2 text-center sm:mb-10"
      >
        <h1 className="font-serif text-[1.9rem] font-normal leading-tight tracking-[0.02em] text-burgundy sm:text-5xl">
          {weddingConfig.envelope.heading}
        </h1>
        <LotusDivider className="mt-2.5 sm:mt-3" />
      </motion.div>

      {/* Interactive 3D Envelope Stage */}
      <div className="relative z-10 flex w-full max-w-[440px] items-center justify-center">
        {/* Petal & champagne gold sparkle burst on open */}
        <AnimatePresence>
          {isOpening && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-0 w-0"
            >
              {PETAL_BURST.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    scale: p.s,
                    rotate: p.r,
                    opacity: [0, 0.95, 0.85, 0],
                  }}
                  transition={{
                    duration: 1.3,
                    delay: p.d,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${p.c}`}
                >
                  <PetalSvg className="h-6 w-5" />
                </motion.div>
              ))}
              {GOLD_SPARKLES.map((s) => (
                <motion.div
                  key={s.id}
                  initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 0 }}
                  animate={{
                    x: s.x,
                    y: s.y,
                    scale: [0, s.s * 1.15, 0],
                    rotate: 90,
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.05,
                    delay: s.d,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-champagne"
                >
                  <GoldSparkle className="h-4 w-4" />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Ground drop shadow beneath envelope */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: isOpening ? 1.08 : 1,
            opacity: isOpening ? 0.22 : 0.36,
          }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute -bottom-7 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-[100%] bg-burgundy-deep blur-xl"
        />

        {/* Envelope Container */}
        <motion.div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label={`Open wedding invitation for ${weddingConfig.couple.groomFirstName} and ${weddingConfig.couple.brideFirstName}`}
          whileHover={!isOpening && !prefersReducedMotion ? { y: -4, scale: 1.01 } : undefined}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group relative aspect-[1.46/1] w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
          style={{ perspective: 1400 }}
        >
          {/* Back interior wall (deep burgundy patterned damask liner) */}
          <div className="absolute inset-0 overflow-hidden rounded-[6px] bg-burgundy-deep shadow-[0_24px_55px_-20px_rgba(61,18,28,0.45)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20px 20px, #dfc798 1px, transparent 1.2px), radial-gradient(circle at 40px 40px, #dfc798 0.8px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute inset-2 rounded-[4px] border border-champagne/25" />
          </div>

          {/* Inner Sliding Invitation Card */}
          <motion.div
            initial={{ y: 0, scale: 0.96 }}
            animate={
              isOpening
                ? {
                    y: "-58%",
                    scale: 1.02,
                    boxShadow: "0 26px 50px -15px rgba(61, 18, 28, 0.38)",
                  }
                : { y: 0, scale: 0.96 }
            }
            transition={{
              duration: 0.78,
              delay: isOpening ? 0.34 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-[6%] bottom-[7%] top-[7%] z-10 flex flex-col items-center justify-center rounded-[4px] border border-champagne/55 bg-gradient-to-b from-[#fffdf9] via-[#faf4eb] to-[#f4eadc] px-4 text-center shadow-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[2px] border border-champagne/30"
            />
            <p className="text-[8.5px] font-medium uppercase tracking-[0.3em] text-champagne-dark sm:text-[9.5px]">
              Save the Date
            </p>
            <p className="mt-1.5 font-serif text-2xl font-medium tracking-[0.03em] text-burgundy sm:text-[2rem]">
              {weddingConfig.couple.groomFirstName}{" "}
              <span className="font-script text-[1.45em] font-normal text-champagne-dark">
                &amp;
              </span>{" "}
              {weddingConfig.couple.brideFirstName}
            </p>
            <div className="my-1.5 h-px w-14 bg-champagne/60" />
            <p className="text-[9.5px] uppercase tracking-[0.26em] text-ink-muted sm:text-[10.5px]">
              {weddingConfig.date.display}
            </p>
            <p className="mt-0.5 font-serif text-xs italic text-ink-muted/85 sm:text-sm">
              {weddingConfig.hero.locationLabel}
            </p>
          </motion.div>

          {/* Left & right envelope side pockets */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[6px]"
          >
            <defs>
              <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5ede2" />
                <stop offset="100%" stopColor="#e8dac9" />
              </linearGradient>
              <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f3e9dc" />
                <stop offset="100%" stopColor="#e5d5c1" />
              </linearGradient>
              <linearGradient id="envBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#fbf6ee" />
                <stop offset="100%" stopColor="#ebdccc" />
              </linearGradient>
            </defs>
            <polygon points="0,0 220,162 0,300" fill="url(#envLeft)" />
            <polygon points="440,0 220,162 440,300" fill="url(#envRight)" />
            {/* Bottom triangular fold with gold piping */}
            <polygon points="0,300 220,148 440,300" fill="url(#envBottom)" />
            <polyline
              points="0,300 220,148 440,300"
              fill="none"
              stroke="#c4a265"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <polyline
              points="0,0 220,162 440,0"
              fill="none"
              stroke="#c4a265"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle engraved foil lines on front bottom flap */}
          <div className="pointer-events-none absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center text-center opacity-80">
            <span className="text-[8.5px] font-medium uppercase tracking-[0.3em] text-champagne-dark/90 sm:text-[9.5px]">
              {weddingConfig.date.shortDisplay}
            </span>
          </div>

          {/* 3D Animated Top Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpening ? -178 : 0 }}
            transition={{
              duration: 0.68,
              ease: [0.42, 0, 0.2, 1],
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              zIndex: isOpening ? 5 : 30,
            }}
            className="absolute inset-x-0 top-0 h-[58%]"
          >
            {/* Outer face of top flap */}
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: "hidden" }}
            >
              <svg
                viewBox="0 0 440 174"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_6px_12px_rgba(61,18,28,0.16)]"
              >
                <defs>
                  <linearGradient id="envFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#fdf9f3" />
                    <stop offset="100%" stopColor="#eadbcc" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,6 Q0,0 6,0 L434,0 Q440,0 440,6 L232,165 Q220,174 208,165 Z"
                  fill="url(#envFlap)"
                />
                <path
                  d="M14,2 L212,155 Q220,161 228,155 L426,2"
                  fill="none"
                  stroke="#c4a265"
                  strokeOpacity="0.58"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Inner face (burgundy silk liner visible once flipped open) */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
            >
              <svg
                viewBox="0 0 440 174"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  d="M0,6 Q0,0 6,0 L434,0 Q440,0 440,6 L232,165 Q220,174 208,165 Z"
                  fill="#4d1824"
                />
                <path
                  d="M24,4 L214,151 Q220,156 226,151 L416,4"
                  fill="none"
                  stroke="#d9be89"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </motion.div>

          {/* Sculpted Burgundy Wax Seal with Couple Initials */}
          <motion.div
            animate={
              isOpening
                ? { scale: 0.4, opacity: 0, y: -14, rotate: -18 }
                : { scale: 1, opacity: 1, y: 0, rotate: 0 }
            }
            transition={{ duration: 0.36, ease: [0.4, 0, 0.2, 1] }}
            className="absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Subtle pulsing halo before opening */}
            {!isOpening && !prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.32, 1], opacity: [0.42, 0, 0.42] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-2 rounded-full border border-champagne/70"
              />
            )}
            <div className="wax-seal relative flex h-[74px] w-[74px] items-center justify-center rounded-full border border-champagne/40 transition-transform duration-300 group-hover:scale-105 sm:h-[86px] sm:w-[86px]">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-champagne-light/55 sm:h-[68px] sm:w-[68px]">
                <span className="font-serif text-base font-medium tracking-[0.06em] text-champagne-light sm:text-lg">
                  {weddingConfig.couple.initials}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Primary Open Button */}
      <motion.div
        animate={{
          opacity: isOpening ? 0 : 1,
          y: isOpening ? 16 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-8 flex flex-col items-center text-center sm:mt-12"
      >
        <button
          type="button"
          onClick={handleOpen}
          className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 touch-manipulation rounded-full border border-champagne/60 bg-burgundy px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory shadow-[0_14px_30px_-10px_rgba(91,30,43,0.48)] transition-all duration-300 hover:bg-burgundy-soft hover:shadow-[0_18px_36px_-10px_rgba(91,30,43,0.6)] active:scale-[0.98]"
        >
          <MailOpen className="h-3.5 w-3.5 text-champagne-light transition-transform duration-300 group-hover:scale-110" />
          <span>{weddingConfig.envelope.buttonLabel}</span>
          <Sparkles className="h-3 w-3 text-champagne-light/80" />
        </button>
      </motion.div>
    </motion.div>
  );
}
