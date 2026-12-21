import React from "react";

interface OrnamentProps {
  className?: string;
}

/** Delicate symmetrical floral lotus divider in champagne gold */
export function LotusDivider({ className = "" }: OrnamentProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-champagne/70" />
      <svg
        width="44"
        height="20"
        viewBox="0 0 44 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-champagne shrink-0"
      >
        <path
          d="M22 2C20.2 6.2 18.8 10 22 14.5C25.2 10 23.8 6.2 22 2Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path
          d="M22 14.5C17.8 13.5 14.5 10.6 13.2 6.5C16.8 6.8 19.8 9.2 22 14.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M22 14.5C26.2 13.5 29.5 10.6 30.8 6.5C27.2 6.8 24.2 9.2 22 14.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M22 14.5C16.5 15.2 11.4 13.8 7.5 11.2C11.5 10.2 16.2 11.2 22 14.5Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M22 14.5C27.5 15.2 32.6 13.8 36.5 11.2C32.5 10.2 27.8 11.2 22 14.5Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="22" cy="17.5" r="1.2" fill="currentColor" />
        <circle cx="3" cy="10" r="1.1" fill="currentColor" fillOpacity="0.7" />
        <circle cx="41" cy="10" r="1.1" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-champagne/70" />
    </div>
  );
}

/** Corner botanical jasmine & rose line-art sprig */
export function BotanicalCorner({
  className = "",
  flipX = false,
  flipY = false,
}: OrnamentProps & { flipX?: boolean; flipY?: boolean }) {
  const transform = `${flipX ? "scaleX(-1)" : ""} ${flipY ? "scaleY(-1)" : ""}`.trim();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={transform ? { transform } : undefined}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Main curving vine */}
      <path
        d="M12 168C14 118 32 76 68 48C96 26 132 16 170 14"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M26 140C42 126 56 120 74 118"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M54 88C72 86 92 78 106 64"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M100 32C116 42 132 46 150 45"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M20 120C6 112 4 98 14 90C24 98 28 110 20 120Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M42 74C28 66 28 50 40 44C50 52 52 64 42 74Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M78 114C86 100 100 98 108 108C98 118 86 120 78 114Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M108 60C114 48 128 46 134 54C126 64 116 66 108 60Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M148 44C158 34 170 36 172 46C164 52 154 52 148 44Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path
        d="M84 30C78 16 86 6 98 8C98 18 94 26 84 30Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Main blossom */}
      <g transform="translate(64 52)">
        <ellipse
          cx="0"
          cy="-9"
          rx="4.2"
          ry="8"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <ellipse
          cx="0"
          cy="9"
          rx="4.2"
          ry="8"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <ellipse
          cx="-9"
          cy="0"
          rx="8"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <ellipse
          cx="9"
          cy="0"
          rx="8"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="0" cy="0" r="2.6" fill="currentColor" fillOpacity="0.65" />
      </g>
      {/* Secondary bud */}
      <g transform="translate(124 20) rotate(24)">
        <ellipse
          cx="0"
          cy="-5.5"
          rx="2.6"
          ry="5.2"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <ellipse
          cx="-5.5"
          cy="0"
          rx="5.2"
          ry="2.6"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <ellipse
          cx="5.5"
          cy="0"
          rx="5.2"
          ry="2.6"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="0" cy="0" r="1.8" fill="currentColor" fillOpacity="0.6" />
      </g>
      {/* Delicate gold berry dots */}
      <circle cx="28" cy="148" r="1.6" fill="currentColor" fillOpacity="0.55" />
      <circle cx="48" cy="128" r="1.4" fill="currentColor" fillOpacity="0.55" />
      <circle cx="96" cy="78" r="1.4" fill="currentColor" fillOpacity="0.55" />
      <circle cx="158" cy="18" r="1.6" fill="currentColor" fillOpacity="0.55" />
      <circle cx="16" cy="72" r="1.4" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

/** Mughal-inspired pointed arch top ornament for heritage cards & headings */
export function ArchCrown({ className = "" }: OrnamentProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-champagne ${className}`}
    >
      <path
        d="M4 22C24 22 40 18 52 8C56 4.5 58.5 3 60 2C61.5 3 64 4.5 68 8C80 18 96 22 116 22"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <path
        d="M16 22C31 22 44 19 54 11C57 8.5 59 7 60 6C61 7 63 8.5 66 11C76 19 89 22 104 22"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.45"
      />
      <circle cx="60" cy="15" r="1.8" fill="currentColor" />
      <circle cx="48" cy="19" r="1" fill="currentColor" fillOpacity="0.6" />
      <circle cx="72" cy="19" r="1" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

/** Delicate single floating rose petal SVG */
export function PetalSvg({ className = "" }: OrnamentProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M14 2C20 6 26 14 23 23C20.5 29.5 12 31 7 26C1.5 20.5 3.5 9.5 14 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Tiny 4-point champagne sparkle star */
export function GoldSparkle({ className = "" }: OrnamentProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z"
        fill="currentColor"
      />
    </svg>
  );
}
