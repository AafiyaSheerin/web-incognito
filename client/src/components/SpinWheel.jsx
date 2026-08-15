import { useState, useMemo, useRef } from "react";
import { motion as m } from "framer-motion";
import WheelSegment from "./WheelSegment.jsx";
import NeonButton from "./NeonButton.jsx";
import { THEMES } from "../utils/themes.js";

// Moana Polynesian Ocean Palette
const PALETTE = [
  "#00D2B8", // Te Fiti Emerald Teal
  "#F8FAFC", // Sand Shell White
  "#FB8500", // Coral Sunset Amber
  "#0096C7", // Motunui Ocean Blue
  "#10B981", // Palm Leaf Green
  "#FF70A6", // Hibiscus Coral Pink
  "#FFB703", // Maui Sun Gold
  "#03045E", // Deep Trench Dark Navy
  "#00F5D4", // Bright Aqua
  "#E11D48", // Moana Wayfinder Crimson
  "#0284C7", // Island Lagoon Blue
  "#F59E0B", // Golden Sand
  "#047857", // Emerald Island
  "#EC4899", // Tropical Pink
  "#00D2B8", // Te Fiti Teal
];

const SIZE = 420;
const RADIUS = SIZE / 2;
const SEGMENT_COUNT = THEMES.length;
const ANGLE_PER = 360 / SEGMENT_COUNT;

export default function SpinWheel({ onRequestSpin, onLanded, disabled }) {
  const [rotation, setRotation] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [burst, setBurst] = useState(false);
  const lockedRef = useRef(false);

  const segments = useMemo(
    () => THEMES.map((t, i) => ({ ...t, color: PALETTE[i % PALETTE.length] })),
    []
  );

  const handleSpinClick = async () => {
    if (isAnimating || disabled || lockedRef.current) return;
    lockedRef.current = true;
    setIsAnimating(true);
    setBurst(false);

    try {
      const winningThemeName = await onRequestSpin();
      const winningIndex = THEMES.findIndex((t) => t.name === winningThemeName);
      const targetIndex = winningIndex >= 0 ? winningIndex : 0;

      const segmentMid = targetIndex * ANGLE_PER + ANGLE_PER / 2;
      const fullSpins = 5 * 360;
      const finalRotation = fullSpins + (360 - segmentMid);

      setRotation((prev) => prev + finalRotation);

      setTimeout(() => {
        setIsAnimating(false);
        setBurst(true);
        onLanded?.(winningThemeName);
      }, 4200);
    } catch (err) {
      setIsAnimating(false);
      lockedRef.current = false;
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Wayfinder Golden Needle Pointer */}
      <div className="relative z-20 -mb-4 drop-shadow-[0_4px_14px_rgba(0,210,184,0.8)]">
        <svg width="40" height="34" viewBox="0 0 40 34">
          <path d="M20 34 L3 3 C3 3 10 0 20 0 C30 0 37 3 37 3 Z" fill="#FFB703" stroke="#00D2B8" strokeWidth="2" />
          <circle cx="20" cy="8" r="4" fill="#00D2B8" stroke="#FFF" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        {/* Te Fiti glowing ocean aura */}
        <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-turquoise/30 via-ocean/30 to-gold/25 blur-3xl animate-flicker" />

        <m.svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          animate={{ rotate: rotation }}
          transition={{ duration: 4.2, ease: [0.12, 0.67, 0.2, 1] }}
          className="relative z-10 rounded-full border-4 border-turquoise/70 shadow-[0_0_36px_rgba(0,210,184,0.5)]"
        >
          {segments.map((seg, i) => (
            <WheelSegment
              key={seg.code}
              index={i}
              total={SEGMENT_COUNT}
              radius={RADIUS - 4}
              color={seg.color}
              label={seg.name}
              iconName={seg.icon}
              center={RADIUS}
            />
          ))}

          {/* Golden Pearl Rim Pegs */}
          {segments.map((_, i) => {
            const pegAngle = i * ANGLE_PER;
            const rad = (Math.PI / 180) * (pegAngle - 90);
            const px = RADIUS + (RADIUS - 8) * Math.cos(rad);
            const py = RADIUS + (RADIUS - 8) * Math.sin(rad);
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r="3.5"
                fill="#FFB703"
                stroke="#04151F"
                strokeWidth="1.2"
              />
            );
          })}

          <circle cx={RADIUS} cy={RADIUS} r={36} fill="#04151F" stroke="#00D2B8" strokeWidth="3" />
        </m.svg>

        {/* Heart of Te Fiti Hub Badge */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#04151F] border-2 border-turquoise shadow-[0_0_20px_rgba(0,210,184,0.7)] overflow-hidden">
            <img src="/te-fiti.png" alt="Heart of Te Fiti" className="w-12 h-12 object-contain animate-pulse" />
          </div>
        </div>

        {/* Bioluminescent Ocean Burst on landing */}
        {burst && (
          <m.div
            className="absolute inset-0 z-30 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {Array.from({ length: 22 }).map((_, i) => {
              const angle = (i / 22) * 360;
              const dist = 160 + Math.random() * 60;
              const x = Math.cos((angle * Math.PI) / 180) * dist;
              const y = Math.sin((angle * Math.PI) / 180) * dist;
              const isGold = i % 2 === 0;
              return (
                <m.span
                  key={i}
                  className={`absolute left-1/2 top-1/2 h-2 w-2 rounded-full ${isGold ? "bg-gold" : "bg-turquoise"}`}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x, y, opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              );
            })}
          </m.div>
        )}
      </div>

      <NeonButton
        className="mt-8 shadow-[0_0_24px_rgba(0,210,184,0.4)]"
        onClick={handleSpinClick}
        disabled={isAnimating || disabled}
      >
        {disabled ? "Already Spun" : isAnimating ? "Spinning..." : "Spin The Wheel"}
      </NeonButton>
    </div>
  );
}

