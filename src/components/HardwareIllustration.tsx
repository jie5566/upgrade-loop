import React, { useState } from "react";
import type { HardwareArtworkId } from "../types/domain";

/** Images live in /public/images; BASE_URL keeps them working under a sub-path (GitHub Pages). */
const IMG = `${import.meta.env.BASE_URL}images/`;

interface HardwareIllustrationProps {
  artwork: HardwareArtworkId;
  size?: number;
  accentRed?: boolean;
}

const IMAGE_MAP: Record<HardwareArtworkId, { src: string; alt: string }> = {
  turntable: {
    src: IMG + "turntable-white.jpg",
    alt: "Modular Turntable White",
  },
  "turntable-black": {
    src: IMG + "turntable-black.jpg",
    alt: "Modular Turntable Black, Studio Edition",
  },
  "stylus-20": {
    src: IMG + "stylus-20.jpg",
    alt: "Ortofon Stylus 20 Nude Elliptical",
  },
  "stylus-30": {
    src: IMG + "stylus-30.jpg",
    alt: "Ortofon Stylus 30 Nude Fine Line",
  },
  "speaker-large": {
    src: IMG + "speaker-large.jpg",
    alt: "Modular Speaker",
  },
  "speaker-small": {
    src: IMG + "speaker-small.jpg",
    alt: "Small Modular Speaker",
  },
  "brutalist-speaker": {
    src: IMG + "brutalist-speaker.jpg",
    alt: "Brutalist Speaker",
  },
  "wifi-module": {
    src: IMG + "wifi-module.jpg",
    alt: "Wi-Fi & AirPlay 2 Module",
  },
  "bt-module": {
    src: IMG + "bt-module.jpg",
    alt: "Bluetooth 5.3 Module",
  },
  "isolation-feet": {
    src: IMG + "isolation-feet.jpg",
    alt: "Turntable acoustic accessories",
  },
  "light-speaker": {
    src: IMG + "light-speaker.jpg",
    alt: "Light Speaker",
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
      aria-label={entry?.alt ?? "Speaker hardware schematic"}
    >
      <rect x="26" y="38" width="168" height="144" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
      <circle cx="110" cy="110" r="42" stroke={strokeAccent} strokeWidth="1.5" fill="#f9f9f9" />
      <circle cx="110" cy="110" r="8" fill="#000000" />
    </svg>
  );
};
