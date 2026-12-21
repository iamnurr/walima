"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { ArchCrown, LotusDivider } from "./BotanicalOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: false };
}

export function Countdown() {
  const prefersReducedMotion = useReducedMotion();
  // Defer live clock reading until mount so SSR & Next 16 cacheComponents stay deterministic
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(weddingConfig.date.iso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "—" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "—" },
    { label: "Minutes", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "—" },
    { label: "Seconds", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "—" },
  ];

  return (
    <section
      aria-label="Wedding Countdown"
      className="relative overflow-hidden border-y border-champagne/25 bg-ivory-deep py-20 sm:py-28"
    >
      {/* Subtle radial blush glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,216,210,0.45)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-serif text-3xl font-light text-burgundy sm:text-5xl">
            {weddingConfig.countdown.heading}
          </h2>
          <LotusDivider className="mt-4" />
        </motion.div>

        {timeLeft?.isComplete ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 font-serif text-3xl italic text-burgundy sm:text-4xl"
          >
            {weddingConfig.countdown.completeMessage}
          </motion.p>
        ) : (
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit, i) => (
              <motion.div
                key={unit.label}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col items-center"
              >
                <ArchCrown className="mb-1.5 h-4 w-16 opacity-75" />
                <div className="arch-frame relative flex aspect-[4/4.3] w-full flex-col items-center justify-center border border-champagne/50 bg-gradient-to-b from-[#fffdf9] to-[#f6ede2] px-3 shadow-[0_18px_40px_-24px_rgba(61,18,28,0.32)]">
                  <div
                    aria-hidden="true"
                    className="arch-frame pointer-events-none absolute inset-1.5 border border-champagne/22"
                  />
                  <div className="relative h-[3.8rem] overflow-hidden sm:h-[4.2rem]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { y: 20, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { y: -20, opacity: 0 }
                        }
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="block font-serif text-[2.75rem] font-light tabular-nums leading-[1.2] text-burgundy sm:text-[3.6rem]"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-1 h-px w-8 bg-champagne/50" />
                  <span className="mt-2 text-[9.5px] font-medium uppercase tracking-[0.22em] text-champagne-dark sm:text-[10px] sm:tracking-[0.3em]">
                    {unit.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
