import React from "react";
import type { HardwareArtworkId } from "../types/domain";

interface HardwareIllustrationProps {
  artwork: HardwareArtworkId;
  size?: number;
  accentRed?: boolean;
}

/**
 * Self-contained monochrome architectural SVG schematics for Transparent hardware.
 * Zero external image requests — works 100% offline in Dealer Local & Consumer Landing.
 */
export const HardwareIllustration: React.FC<HardwareIllustrationProps> = ({
  artwork,
  size = 180,
  accentRed = false,
}) => {
  const red = accentRed ? "#ff0000" : "#000000";

  switch (artwork) {
    case "turntable":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Transparent Turntable schematic"
        >
          {/* Aluminum chassis */}
          <rect x="20" y="34" width="180" height="152" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
          {/* Corner hardware screws */}
          <circle cx="30" cy="44" r="2" fill="#000000" />
          <circle cx="190" cy="44" r="2" fill="#000000" />
          <circle cx="30" cy="176" r="2" fill="#000000" />
          <circle cx="190" cy="176" r="2" fill="#000000" />
          {/* Platter */}
          <circle cx="96" cy="110" r="58" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
          <circle cx="96" cy="110" r="46" stroke="#cccccc" strokeWidth="1" />
          <circle cx="96" cy="110" r="18" stroke={red} strokeWidth="1.5" fill="#ffffff" />
          <circle cx="96" cy="110" r="3" fill="#000000" />
          {/* Tonearm base & arm */}
          <circle cx="174" cy="64" r="11" stroke="#000000" strokeWidth="1.5" />
          <circle cx="174" cy="64" r="3" fill="#000000" />
          <line x1="174" y1="64" x2="156" y2="144" stroke="#000000" strokeWidth="2" />
          {/* Cartridge headshell */}
          <rect x="148" y="142" width="12" height="18" transform="rotate(14 148 142)" fill="#000000" />
          {/* Pitch / power control */}
          <rect x="34" y="156" width="18" height="8" stroke="#000000" strokeWidth="1" />
        </svg>
      );

    case "stylus-20":
    case "stylus-30":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Ortofon Stylus upgrade schematic"
        >
          {/* Blueprint framing marks */}
          <path d="M24 36V24H36M196 36V24H184M24 184V196H36M196 184V196H184" stroke="#cccccc" strokeWidth="1" />
          {/* Cartridge body */}
          <path d="M54 88L142 66L172 80L156 126L68 142L54 88Z" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
          {/* Stylus assembly highlighted */}
          <path d="M126 70L172 80L156 126L114 134L126 70Z" fill="#000000" />
          {/* Cantilever & diamond tip */}
          <line x1="154" y1="126" x2="178" y2="154" stroke="#000000" strokeWidth="1.5" />
          <polygon points="178,154 183,164 173,161" fill={red} />
          {/* Precision label line */}
          <line x1="68" y1="164" x2="156" y2="164" stroke="#cccccc" strokeWidth="1" />
          <text x="110" y="180" textAnchor="middle" fill="#000000" fontSize="9.5" fontFamily="monospace">
            {artwork === "stylus-30" ? "OM SERIES / FINE LINE 30" : "OM SERIES / NUDE ELLIPTICAL 20"}
          </text>
        </svg>
      );

    case "speaker-large":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Transparent Speaker schematic"
        >
          {/* Outer aluminum unibody */}
          <rect x="26" y="38" width="168" height="144" stroke="#000000" strokeWidth="2" fill="#ffffff" />
          {/* Tempered glass inner frame */}
          <rect x="34" y="46" width="152" height="128" stroke="#cccccc" strokeWidth="1" />
          {/* Woofer */}
          <circle cx="94" cy="110" r="42" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
          <circle cx="94" cy="110" r="14" stroke="#000000" strokeWidth="1.5" />
          {/* Two drivers */}
          <circle cx="158" cy="84" r="18" stroke="#000000" strokeWidth="1.5" />
          <circle cx="158" cy="84" r="5" fill="#000000" />
          <circle cx="158" cy="136" r="18" stroke="#000000" strokeWidth="1.5" />
          <circle cx="158" cy="136" r="5" fill="#000000" />
          {/* Control dials */}
          <circle cx="46" cy="162" r="4" stroke="#000000" strokeWidth="1" />
          <circle cx="60" cy="162" r="4" stroke="#000000" strokeWidth="1" />
          <circle cx="74" cy="162" r="4" stroke="#000000" strokeWidth="1" />
        </svg>
      );

    case "speaker-small":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Small Transparent Speaker schematic"
        >
          <rect x="40" y="54" width="140" height="112" stroke="#000000" strokeWidth="2" fill="#ffffff" />
          <rect x="48" y="62" width="124" height="96" stroke="#cccccc" strokeWidth="1" />
          <circle cx="84" cy="108" r="24" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
          <circle cx="84" cy="108" r="7" fill="#000000" />
          <circle cx="136" cy="108" r="24" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
          <circle cx="136" cy="108" r="7" fill="#000000" />
          <circle cx="60" cy="146" r="3" stroke="#000000" strokeWidth="1" />
          <circle cx="72" cy="146" r="3" stroke="#000000" strokeWidth="1" />
        </svg>
      );

    case "wifi-module":
    case "bt-module":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Modular wireless upgrade bay"
        >
          {/* Back bay slot */}
          <rect x="48" y="56" width="124" height="108" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
          <rect x="64" y="72" width="92" height="76" stroke="#000000" strokeWidth="1" strokeDasharray="3 3" />
          {/* Module PCB */}
          <rect x="76" y="84" width="68" height="52" fill="#000000" />
          <circle cx="92" cy="100" r="3" fill="#ffffff" />
          <line x1="102" y1="100" x2="132" y2="100" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="92" y1="116" x2="132" y2="116" stroke="#777777" strokeWidth="1.5" />
          <text x="64" y="182" fill="#000000" fontSize="11" fontFamily="monospace">
            {artwork === "wifi-module" ? "MODULAR BAY / WI-FI + AIRPLAY 2" : "MODULAR BAY / BT 5.3 AURACAST"}
          </text>
        </svg>
      );

    case "isolation-feet":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Acoustic Isolation Feet"
        >
          {[56, 124].map((x) => (
            <g key={x}>
              <rect x={x} y="82" width="40" height="16" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
              <rect x={x + 6} y="98" width="28" height="24" fill="#000000" />
              <rect x={x + 2} y="122" width="36" height="10" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
            </g>
          ))}
          <line x1="40" y1="142" x2="180" y2="142" stroke="#cccccc" strokeWidth="1" />
        </svg>
      );

    case "light-speaker":
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Light Speaker schematic"
        >
          <path d="M84 54C84 38 136 38 136 54" stroke="#000000" strokeWidth="1.5" />
          <rect x="68" y="54" width="84" height="114" stroke="#000000" strokeWidth="1.5" fill="#ffffff" />
          <circle cx="110" cy="112" r="24" stroke="#000000" strokeWidth="1.5" fill="#f9f9f9" />
          <circle cx="110" cy="112" r="6" fill={red} />
          <line x1="68" y1="146" x2="152" y2="146" stroke="#000000" strokeWidth="1" />
        </svg>
      );
  }
};
