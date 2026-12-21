"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { LotusDivider } from "./BotanicalOrnaments";

export function LocationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="venue"
      className="relative overflow-hidden border-t border-champagne/25 bg-ivory-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Clean Minimal Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-xl text-center"
        >
          <h2 className="font-serif text-4xl font-light text-burgundy sm:text-5xl">
            The Venue
          </h2>
          <LotusDivider className="mt-4" />
        </motion.div>

        {/* Minimal Venue Card with Interactive Map instead of placeholder palace photo */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[16px] border border-champagne/45 bg-gradient-to-b from-[#fffdf9] to-[#f4eadd] p-3 text-center shadow-[0_26px_60px_-32px_rgba(61,18,28,0.34)] sm:p-4"
        >
          <div className="relative h-[250px] w-full overflow-hidden rounded-[12px] border border-champagne/30 bg-parchment sm:h-[360px]">
            <iframe
              title={`Map of ${weddingConfig.venue.name}`}
              src={weddingConfig.venue.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale-[22%] sepia-[14%] contrast-[0.96]"
            />
          </div>

          <div className="px-3 py-7 sm:px-4 sm:py-8">
            <h3 className="font-serif text-[1.85rem] font-normal leading-tight text-burgundy sm:text-4xl">
              {weddingConfig.venue.name}
            </h3>
            <p className="mt-2.5 inline-flex items-start justify-center gap-1.5 text-left text-sm leading-relaxed text-ink-muted sm:items-center sm:text-center">
              <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne-dark sm:mt-0" />
              <span>
                {weddingConfig.venue.address}, {weddingConfig.venue.city}
              </span>
            </p>
            <div className="mt-6">
              <a
                href={weddingConfig.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 touch-manipulation rounded-full bg-burgundy px-7 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory shadow-[0_12px_28px_-10px_rgba(91,30,43,0.45)] transition hover:bg-burgundy-soft active:scale-[0.98] sm:w-auto"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
