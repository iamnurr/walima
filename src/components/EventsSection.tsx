"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Clock, ExternalLink, MapPin } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ArchCrown, LotusDivider } from "./BotanicalOrnaments";

export function EventsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Minimal Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-xl text-center sm:mb-14"
        >
          <h2 className="font-serif text-4xl font-light text-burgundy sm:text-5xl">
            {weddingConfig.events.heading}
          </h2>
          <LotusDivider className="mt-4" />
        </motion.div>

        {/* Responsive centered layout for 1, 2, or 4 event arch cards */}
        <div
          className={
            weddingConfig.events.items.length === 1
              ? "mx-auto max-w-sm"
              : weddingConfig.events.items.length === 2
              ? "mx-auto grid max-w-2xl grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-8"
              : "grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7"
          }
        >
          {weddingConfig.events.items.map((event, index) => (
            <motion.article
              key={event.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col items-center text-center"
            >
              <ArchCrown className="mb-1.5 h-4 w-20 opacity-75" />

              <div className="arch-frame flex h-full w-full flex-col overflow-hidden border border-champagne/45 bg-gradient-to-b from-[#fffdf9] to-[#f4eadd] p-3 shadow-[0_20px_50px_-28px_rgba(61,18,28,0.28)] transition-all duration-400 hover:-translate-y-1">
                <div className="arch-frame relative aspect-[4/4.2] w-full overflow-hidden bg-parchment">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes={
                      weddingConfig.events.items.length === 1
                        ? "(max-width: 640px) 92vw, 384px"
                        : weddingConfig.events.items.length === 2
                        ? "(max-width: 640px) 92vw, 320px"
                        : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                    }
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-champagne-light/60 bg-ivory/92 px-3.5 py-1 text-[9px] font-medium uppercase tracking-[0.26em] text-burgundy backdrop-blur-sm">
                    {event.dayOfWeek}
                  </span>
                </div>

                <div className="flex flex-1 flex-col items-center px-2 pb-5 pt-5">
                  <h3 className="font-serif text-3xl font-normal text-burgundy">
                    {event.title}
                  </h3>

                  <div className="my-3 h-px w-10 bg-champagne/55" />

                  <div className="space-y-1.5 text-xs text-ink-muted">
                    <p className="flex items-center justify-center gap-1.5 font-medium text-ink">
                      <CalendarDays className="h-3 w-3 text-champagne-dark" />
                      <span>{event.date}</span>
                    </p>
                    <p className="flex items-center justify-center gap-1.5">
                      <Clock className="h-3 w-3 text-champagne-dark" />
                      <span>{event.time}</span>
                    </p>
                    <p className="flex items-center justify-center gap-1.5 text-burgundy/90">
                      <MapPin className="h-3 w-3 text-champagne-dark" />
                      <span>{event.venue}</span>
                    </p>
                  </div>

                  {event.mapUrl ? (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[10px] font-medium uppercase tracking-[0.24em] text-champagne-dark transition hover:text-burgundy"
                    >
                      <span>Map</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
