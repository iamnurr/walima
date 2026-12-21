"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { LotusDivider } from "./BotanicalOrnaments";

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const photos = weddingConfig.gallery.photos;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-champagne/25 bg-ivory-deep py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-xl text-center sm:mb-16"
        >
          <h2 className="font-serif text-4xl font-light text-burgundy sm:text-5xl">
            Gallery
          </h2>
          <LotusDivider className="mt-4" />
        </motion.div>

        {/* Editorial Masonry Grid */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 lg:gap-6 lg:space-y-6">
          {photos.map((photo, index) => {
            const aspectClass =
              photo.aspect === "portrait"
                ? "aspect-[3/4]"
                : photo.aspect === "square"
                ? "aspect-square"
                : "aspect-[4/3]";

            return (
              <motion.figure
                key={photo.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View larger photo: ${photo.caption}`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-[12px] border border-champagne/30 bg-parchment text-left shadow-[0_20px_45px_-28px_rgba(61,18,28,0.38)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                >
                  <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/65 via-burgundy-deep/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/40 bg-burgundy-deep/45 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="font-serif text-lg italic text-ivory">
                        {photo.caption}
                      </span>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Animated Lightbox */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activePhoto.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1e0b10]/94 p-4 backdrop-blur-md sm:p-8"
          >
            {/* Top Bar */}
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne-light/90">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-champagne/40 bg-burgundy-deep/60 text-ivory transition hover:border-champagne hover:bg-burgundy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-champagne/40 bg-burgundy-deep/65 text-ivory transition hover:border-champagne hover:bg-burgundy sm:left-7 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-champagne/40 bg-burgundy-deep/65 text-ivory transition hover:border-champagne hover:bg-burgundy sm:right-7 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Active Image */}
            <motion.div
              key={activePhoto.id}
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[82vh] w-full max-w-4xl flex-col items-center"
            >
              <div className="relative h-[68vh] w-full overflow-hidden rounded-[8px] border border-champagne/25 sm:h-[74vh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="92vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
              <p className="mt-4 font-serif text-lg italic text-champagne-light sm:text-xl">
                {activePhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
