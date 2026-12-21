"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import {
  ArchCrown,
  BotanicalCorner,
  LotusDivider,
  PetalSvg,
} from "./BotanicalOrnaments";

const NAV_LINKS = [
  { href: "#events", label: "Events" },
  { href: "#venue", label: "Venue" },
];

const FLOATING_PETALS = [
  { id: 1, left: "8%", top: "18%", dur: 11, delay: 0, size: "h-5 w-4", drift: 26 },
  { id: 2, left: "88%", top: "14%", dur: 13, delay: 1.5, size: "h-4 w-3.5", drift: -22 },
  { id: 3, left: "78%", top: "74%", dur: 14, delay: 0.8, size: "h-6 w-5", drift: -30 },
  { id: 4, left: "14%", top: "78%", dur: 12, delay: 2.1, size: "h-4 w-3.5", drift: 18 },
  { id: 5, left: "50%", top: "10%", dur: 15, delay: 1.2, size: "h-3.5 w-3", drift: 16 },
];

interface HeroSectionProps {
  /** Triggers entrance animation right after envelope opens */
  revealed: boolean;
}

export function HeroSection({ revealed }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const revealEase = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      {/* Quiet Floating Editorial Navigation */}
      <motion.header
        initial={false}
        animate={{
          opacity: revealed ? 1 : 0,
          y: revealed ? 0 : -16,
        }}
        transition={{ duration: 0.6, delay: revealed ? 0.35 : 0, ease: revealEase }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-champagne/25 bg-ivory/88 py-3 shadow-[0_8px_30px_-20px_rgba(61,18,28,0.28)] backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-serif text-lg tracking-[0.14em] text-burgundy transition hover:text-burgundy-soft"
          >
            {weddingConfig.couple.initials}
          </a>

          <nav aria-label="Invitation sections" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[10.5px] font-medium uppercase tracking-[0.24em] text-ink-muted transition hover:text-burgundy after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 cursor-pointer items-center justify-center touch-manipulation rounded-full border border-champagne/40 bg-ivory/85 text-burgundy backdrop-blur-sm md:hidden"
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label="Mobile invitation navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: revealEase }}
              className="overflow-hidden border-t border-champagne/25 bg-ivory/96 backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col items-center gap-2 px-6 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] w-full max-w-xs items-center justify-center touch-manipulation rounded-full text-xs font-medium uppercase tracking-[0.26em] text-ink transition hover:bg-burgundy/5 hover:text-burgundy"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Full-Screen Editorial Hero */}
      <section
        id="top"
        className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-gradient-to-b from-[#faf6f0] via-[#f6efe6] to-[#efe4d6] pb-12 pt-20 sm:pb-20 sm:pt-28"
      >
        {/* Warm radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(232,213,207,0.45)_0%,rgba(250,246,240,0.0)_56%)]"
        />

        {/* Delicate corner botanicals */}
        <BotanicalCorner className="absolute -left-4 top-10 h-36 w-36 text-champagne/40 sm:h-56 sm:w-56" />
        <BotanicalCorner
          flipX
          flipY
          className="absolute -bottom-6 -right-4 h-36 w-36 text-burgundy/18 sm:h-56 sm:w-56"
        />

        {/* Subtle drifting rose petals */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {FLOATING_PETALS.map((p) => (
              <motion.div
                key={p.id}
                style={{ left: p.left, top: p.top }}
                animate={{
                  y: [0, 26, -8, 0],
                  x: [0, p.drift, -p.drift * 0.4, 0],
                  rotate: [0, 28, -18, 0],
                  opacity: [0.22, 0.48, 0.28, 0.22],
                }}
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute text-blush-deep/55"
              >
                <PetalSvg className={p.size} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Typography Column */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
            <motion.p
              initial={false}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: revealed ? 0.16 : 0, ease: revealEase }}
              className="text-[10px] font-medium uppercase tracking-[0.26em] text-champagne-dark sm:text-[11.5px] sm:tracking-[0.34em]"
            >
              Together With Our Families
            </motion.p>

            <motion.div
              initial={false}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.85, delay: revealed ? 0.28 : 0, ease: revealEase }}
              className="mt-3.5 sm:mt-5"
            >
              <h1 className="font-serif text-[2.7rem] font-light leading-[1.04] tracking-[0.02em] text-burgundy sm:text-7xl lg:text-[5rem]">
                {weddingConfig.couple.groomFirstName}{" "}
                <span className="font-script text-[0.72em] font-normal text-champagne-dark">
                  &amp;
                </span>{" "}
                {weddingConfig.couple.brideFirstName}
              </h1>
            </motion.div>

            {/* Minimal Date & Location */}
            <motion.p
              initial={false}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.75, delay: revealed ? 0.44 : 0, ease: revealEase }}
              className="mt-4 border-y border-champagne/40 px-2 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted sm:mt-6 sm:px-0 sm:py-3.5 sm:text-[13px] sm:tracking-[0.28em]"
            >
              {weddingConfig.date.display} · {weddingConfig.hero.locationLabel}
            </motion.p>

            <motion.div
              initial={false}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: revealed ? 0.58 : 0, ease: revealEase }}
              className="mt-6 sm:mt-8"
            >
              <a
                href="#events"
                className="inline-flex min-h-[46px] items-center touch-manipulation rounded-full bg-burgundy px-8 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory shadow-[0_12px_28px_-10px_rgba(91,30,43,0.45)] transition hover:bg-burgundy-soft active:scale-[0.98]"
              >
                View Events
              </a>
            </motion.div>
          </div>

          {/* Arched Editorial Portrait Column */}
          <motion.div
            initial={false}
            animate={
              revealed
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.95, y: 24 }
            }
            transition={{ duration: 1.0, delay: revealed ? 0.22 : 0, ease: revealEase }}
            className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[400px] lg:max-w-[440px]">
              {/* Mughal crown accent resting above arch */}
              <ArchCrown className="mx-auto mb-2 h-7 w-32 opacity-90" />

              {/* Outer offset champagne hairline arch frame */}
              <div
                aria-hidden="true"
                className="arch-frame pointer-events-none absolute -inset-2.5 top-7 border border-champagne/55 sm:-inset-3.5 sm:top-6"
              />

              {/* Primary Portrait Arch */}
              <div className="arch-frame relative aspect-[3/4] w-full overflow-hidden border border-ivory bg-parchment shadow-[0_32px_70px_-24px_rgba(61,18,28,0.42)]">
                <motion.div
                  aria-hidden="false"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.035, 1], y: [0, -4, 0] }
                  }
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={weddingConfig.hero.image}
                    alt={weddingConfig.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 55vw, 440px"
                    quality={90}
                    className="object-cover object-top transition-transform duration-[1800ms] ease-out hover:scale-[1.03]"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-burgundy-deep/28 via-transparent to-transparent"
                />
              </div>

              {/* Quiet floating monogram tag centered on mobile, offset left on desktop */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-champagne/60 bg-ivory/95 px-4 py-1.5 shadow-[0_12px_28px_-12px_rgba(61,18,28,0.3)] backdrop-blur-sm sm:-left-6 sm:translate-x-0 sm:px-5 sm:py-2.5">
                <p className="font-serif text-xs uppercase tracking-[0.22em] text-burgundy sm:text-sm">
                  {weddingConfig.date.shortDisplay}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#quote"
          aria-label="Scroll to invitation details"
          initial={false}
          animate={revealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: revealed ? 0.95 : 0 }}
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-champagne-dark transition hover:text-burgundy sm:flex"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.32em]">
            Scroll
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.a>

        {/* Bottom hairline divider */}
        <div className="mx-auto mt-10 w-full max-w-xs px-5 sm:hidden">
          <LotusDivider />
        </div>
      </section>
    </>
  );
}
