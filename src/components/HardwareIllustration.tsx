import React, { useState } from "react";
import type { HardwareArtworkId } from "../types/domain";

interface HardwareIllustrationProps {
  artwork: HardwareArtworkId;
  size?: number;
  accentRed?: boolean;
}

const IMAGE_MAP: Record<HardwareArtworkId, { src: string; alt: string }> = {
  turntable: {
    src: "/images/turntable-white.jpg",
    alt: "Transparent Turntable White",
  },
  "turntable-black": {
    src: "/images/turntable-black.jpg",
    alt: "Transparent Turntable Black Studio Edition",
  },
  "stylus-20": {
    src: "/images/stylus-20.jpg",
    alt: "Ortofon Stylus 20 Nude Elliptical",
  },
  "stylus-30": {
    src: "/images/stylus-30.jpg",
    alt: "Ortofon Stylus 30 Nude Fine Line",
  },
  "speaker-large": {
    src: "/images/speaker-large.jpg",
    alt: "Transparent Speaker",
  },
  "speaker-small": {
    src: "/images/speaker-small.jpg",
    alt: "Small Transparent Speaker",
  },
  "brutalist-speaker": {
    src: "/images/brutalist-speaker.jpg",
    alt: "Transparent Brutalist Speaker",
  },
  "wifi-module": {
    src: "/images/wifi-module.jpg",
    alt: "Transparent Wi-Fi & AirPlay 2 Module",
  },
  "bt-module": {
    src: "/images/bt-module.jpg",
    alt: "Transparent Bluetooth 5.3 Module",
  },
  "isolation-feet": {
    src: "/images/isolation-feet.jpg",
    alt: "Transparent Turntable Acoustic Accessories",
  },
  "light-speaker": {
    src: "/images/light-speaker.jpg",
    alt: "Transparent Light Speaker",
  },
};

/**
 * Renders real local studio product photography (stored in /public/images/ for 100% offline use).
 * Uses mix-blend-mode: multiply so white studio backgrounds blend seamlessly into #f9f9f9 plinths.
 * Falls back to a clean monochrome SVG schematic if an image fails to load.
 */
export const HardwareIllustration: React.FC<HardwareIllustrationProps> = ({
  artwork,
  size = 200,
  accentRed = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const entry = IMAGE_MAP[artwork];

  if (!imgFailed && entry) {
    return (
      <img
        src={entry.src}
        alt={entry.alt}
        loading="lazy"
        onError={() => setImgFailed(true)}
        style={{
          width: size,
          height: size,
          maxWidth: "100%",
          objectFit: "contain",
          mixBlendMode: "multiply",
          display: "block",
        }}
      />
    );
  }

  const strokeAccent = accentRed ? "#ff0000" : "#000000";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={entry?.alt ?? "Transparent hardware schematic"}
    >
      <rect x="26" y="38" width="168" height="144" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
      <circle cx="110" cy="110" r="42" stroke={strokeAccent} strokeWidth="1.5" fill="#f9f9f9" />
      <circle cx="110" cy="110" r="8" fill="#000000" />
    </svg>
  );
};
