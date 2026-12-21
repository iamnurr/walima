"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { LotusDivider } from "./BotanicalOrnaments";

export function StorySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-burgundy-deep py-16 text-ivory sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,162,101,0.14)_0%,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl px-6 text-center"
      >
        <LotusDivider className="mb-6 opacity-90" />
        <blockquote className="font-serif text-lg font-light italic leading-relaxed text-ivory/95 sm:text-2xl">
          &ldquo;{weddingConfig.quote.text}&rdquo;
        </blockquote>
        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne-light">
          {weddingConfig.quote.attribution}
        </p>
      </motion.div>
    </section>
  );
}
