"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { BotanicalCorner, LotusDivider } from "./BotanicalOrnaments";

interface FooterProps {
  onReplayEnvelope: () => void;
}

export function Footer({ onReplayEnvelope }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-burgundy-deep text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,162,101,0.14)_0%,transparent_66%)]"
      />

      <BotanicalCorner className="absolute -left-3 -top-3 h-36 w-36 text-champagne/25 sm:h-56 sm:w-56" />
      <BotanicalCorner
        flipX
        className="absolute -right-3 -top-3 h-36 w-36 text-champagne/25 sm:h-56 sm:w-56"
      />
      <BotanicalCorner
        flipY
        className="absolute -bottom-3 -left-3 h-32 w-32 text-champagne/18 sm:h-48 sm:w-48"
      />
      <BotanicalCorner
        flipX
        flipY
        className="absolute -bottom-3 -right-3 h-32 w-32 text-champagne/18 sm:h-48 sm:w-48"
      />

      {/* Closing Statement */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="foil-text-light font-serif text-5xl font-normal tracking-[0.04em] sm:text-7xl">
            {weddingConfig.couple.groomFirstName}{" "}
            <span className="font-script text-[1.1em] font-normal">&amp;</span>{" "}
            {weddingConfig.couple.brideFirstName}
          </p>

          <LotusDivider className="my-6" />

          <p className="font-serif text-2xl font-light italic text-ivory/90 sm:text-3xl">
            {weddingConfig.closing.message}
          </p>

          <p className="mt-4 text-xs uppercase tracking-[0.32em] text-champagne-light/85">
            {weddingConfig.date.display} · {weddingConfig.hero.locationLabel}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-champagne/45 bg-ivory/5 px-6 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-champagne-light transition hover:border-champagne-light hover:bg-ivory/10"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Replay Envelope</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Minimal Bottom Bar */}
      <div className="relative z-10 border-t border-champagne/20 py-5 text-center text-[10px] uppercase tracking-[0.28em] text-ivory/55">
        {weddingConfig.couple.hashtag}
      </div>
    </footer>
  );
}
