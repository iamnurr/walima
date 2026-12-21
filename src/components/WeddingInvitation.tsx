"use client";

import React, { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { EnvelopeOpening } from "./EnvelopeOpening";
import { HeroSection } from "./HeroSection";
import { StorySection } from "./StorySection";
import { Countdown } from "./Countdown";
import { EventsSection } from "./EventsSection";
import { GallerySection } from "./GallerySection";
import { LocationSection } from "./LocationSection";
import { MusicPlayer } from "./MusicPlayer";
import { Footer } from "./Footer";

export function WeddingInvitation() {
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleStartOpen = () => {
    // Begin subtle hero entrance just as the envelope starts lifting away
    setHeroRevealed(true);
  };

  const handleCompleteEnvelope = () => {
    setShowEnvelope(false);
    setHeroRevealed(true);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setHeroRevealed(false);
    setShowEnvelope(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ivory text-ink">
        <AnimatePresence>
          {showEnvelope && (
            <EnvelopeOpening
              onStartOpen={handleStartOpen}
              onComplete={handleCompleteEnvelope}
            />
          )}
        </AnimatePresence>

        <main aria-hidden={showEnvelope}>
          <HeroSection revealed={heroRevealed} />
          <StorySection />
          <Countdown />
          <EventsSection />
          <GallerySection />
          <LocationSection />
        </main>

        <Footer onReplayEnvelope={handleReplayEnvelope} />

        {/* Optional Music Toggle — never autoplays before user clicks play */}
        <MusicPlayer visible={!showEnvelope} />
      </div>
    </MotionConfig>
  );
}
