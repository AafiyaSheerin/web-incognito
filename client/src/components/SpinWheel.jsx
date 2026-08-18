import { useState, useMemo, useRef } from "react";
import { motion as m } from "framer-motion";
import WheelSegment from "./WheelSegment.jsx";
import NeonButton from "./NeonButton.jsx";
import TeFitiSymbol from "./TeFitiSymbol.jsx";
import { THEMES } from "../utils/themes.js";
import { Sparkles } from "lucide-react";

const SIZE = 440;
const RADIUS = SIZE / 2;
const SEGMENT_COUNT = THEMES.length; // Exactly 15 themes
const ANGLE_PER = 360 / SEGMENT_COUNT;

export default function SpinWheel({ onRequestSpin, onLanded, disabled }) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinStage, setSpinStage] = useState("IDLE"); // "IDLE" | "ACCEL" | "FAST" | "DECEL" | "LOCKED"
  const [pointerBounce, setPointerBounce] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [sparks, setSparks] = useState([]);
  const lockedRef = useRef(false);
  const containerRef = useRef(null);

  const segments = useMemo(() => THEMES, []);

  // Desktop Mouse Parallax & 3D Tilt
  const handleMouseMove = (e) => {
    if (!containerRef.current || isSpinning) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 12, y: -y * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const triggerSparks = () => {
    const newSparks = Array.from({ length: 28 }).map((_, i) => {
      const angle = (i / 28) * 360 + (Math.random() * 20 - 10);
      const dist = 140 + Math.random() * 90;
      const colors = ["#00F5D4", "#FF7A00", "#FF5E7E", "#FBBF24", "#38BDF8", "#FFFFFF"];
      return {
        id: Date.now() + i,
        x: Math.cos((angle * Math.PI) / 180) * dist,
        y: Math.sin((angle * Math.PI) / 180) * dist,
        color: colors[i % colors.length],
        size: 3 + Math.random() * 4,
      };
    });
    setSparks(newSparks);
    setTimeout(() => setSparks([]), 1300);
  };

  const handleSpinClick = async () => {
    if (isSpinning || disabled || lockedRef.current) return;
    lockedRef.current = true;
    setIsSpinning(true);
    setSpinStage("ACCEL");
    triggerSparks();

    try {
      const winningThemeName = await onRequestSpin();
      const winningIndex = THEMES.findIndex((t) => t.name === winningThemeName);
      const targetIndex = winningIndex >= 0 ? winningIndex : 0;

      // Pointer is at top center (270 degrees / -90 degrees in standard SVG)
      const segmentMid = targetIndex * ANGLE_PER + ANGLE_PER / 2;
      const fullSpins = 6 * 360;
      const targetRotation = fullSpins + (360 - segmentMid);

      // Pointer tick simulation during spin
      const tickInterval = setInterval(() => {
        setPointerBounce((p) => !p);
      }, 130);

      setTimeout(() => setSpinStage("FAST"), 700);
      setTimeout(() => setSpinStage("DECEL"), 2700);

      setRotation((prev) => prev + targetRotation);

      setTimeout(() => {
        clearInterval(tickInterval);
        setSpinStage("LOCKED");
        setIsSpinning(false);
        triggerSparks();
        onLanded?.(winningThemeName);
      }, 4500);
    } catch (err) {
      setIsSpinning(false);
      lockedRef.current = false;
      setSpinStage("IDLE");
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center select-none [perspective:1200px]"
    >
      {/* Primary Action Button PLACED AT THE TOP OF THE WHEEL */}
      <div className="mb-8 z-30">
        <NeonButton
          variant="primary"
          className="!px-12 !py-4 !text-base shadow-glow-turquoise font-black tracking-[0.25em]"
          onClick={handleSpinClick}
          disabled={isSpinning || disabled}
        >
          <Sparkles size={18} className="text-white animate-pulse" />
          {disabled ? "CHALLENGE LOCKED" : isSpinning ? "DISCOVERING THEME..." : "SPIN WHEEL"}
        </NeonButton>
      </div>

      {/* Tropical Shell / Jade Pointer (Top Center) */}
      <div className="relative z-30 -mb-5 flex flex-col items-center">
        <m.div
          animate={pointerBounce ? { y: [-3, 0], scale: [1.12, 1] } : { y: 0, scale: 1 }}
          transition={{ duration: 0.12 }}
          className="drop-shadow-[0_4px_16px_rgba(6,182,212,0.9)]"
        >
          <svg width="44" height="40" viewBox="0 0 44 40">
            {/* Shell-carved pointer with gold border */}
            <path
              d="M22 40 L2 6 C2 6 11 0 22 0 C33 0 42 6 42 6 Z"
              fill="#06B6D4"
              stroke="#FBBF24"
              strokeWidth="2.5"
            />
            {/* Inner Pearl Gem */}
            <circle cx="22" cy="12" r="5" fill="#FFFFFF" />
            <circle cx="22" cy="12" r="2.5" fill="#0E7490" />
          </svg>
        </m.div>
      </div>

      {/* 3D Wheel Assembly Container with Mouse Parallax Tilt */}
      <m.div
        animate={{ rotateX: tilt.y, rotateY: tilt.x }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative"
        style={{ width: SIZE, height: SIZE }}
      >
        {/* Layer 1: Ambient Tropical Ocean Bioluminescent Aura */}
        <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-turquoise/30 via-sunset/25 to-coral/30 blur-3xl animate-pulseGlow" />

        {/* Layer 2: Outer Carved Volcanic Stone Artifact Ring with 15 Gold Pearls */}
        <div className="absolute -inset-4 rounded-full border-4 border-turquoise-deep/60 bg-gradient-to-b from-[#2B1B17] via-[#1A1215] to-[#0A0D14] shadow-[0_14px_45px_rgba(0,0,0,0.9),inset_0_2px_6px_rgba(255,255,255,0.2)]">
          {/* 15 Polynesian Carved Notch Markers around rim */}
          {Array.from({ length: 15 }).map((_, i) => {
            const angle = (i / 15) * 360;
            const rad = (Math.PI / 180) * (angle - 90);
            const offset = SIZE / 2 + 10;
            const px = SIZE / 2 + offset * Math.cos(rad) - 4;
            const py = SIZE / 2 + offset * Math.sin(rad) - 4;
            return (
              <span
                key={i}
                className="absolute w-2.5 h-2.5 rounded-full bg-[#FBBF24] border border-[#040B14] shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                style={{ left: px, top: py }}
              />
            );
          })}
        </div>

        {/* Layer 3: Rotating SVG Wheel with 15 Unique Colors */}
        <m.svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          animate={{ rotate: rotation }}
          transition={{ duration: 4.5, ease: [0.15, 0.85, 0.25, 1] }}
          className="relative z-10 rounded-full border-2 border-turquoise-glow/70 shadow-[0_0_35px_rgba(0,0,0,0.85)]"
        >
          {segments.map((seg, i) => (
            <WheelSegment
              key={seg.code}
              index={i}
              total={SEGMENT_COUNT}
              radius={RADIUS - 6}
              color={seg.color}
              textColor={seg.textColor}
              label={seg.name}
              iconName={seg.icon}
              center={RADIUS}
            />
          ))}

          {/* Golden Pearl Spoke Pegs */}
          {segments.map((_, i) => {
            const pegAngle = i * ANGLE_PER;
            const rad = (Math.PI / 180) * (pegAngle - 90);
            const px = RADIUS + (RADIUS - 12) * Math.cos(rad);
            const py = RADIUS + (RADIUS - 12) * Math.sin(rad);
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r="3.5"
                fill="#FFFFFF"
                stroke="#040B14"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Inner Golden Hub Ring */}
          <circle cx={RADIUS} cy={RADIUS} r={38} fill="#07172C" stroke="#FBBF24" strokeWidth="3" />
        </m.svg>

        {/* Layer 4: Central Te Fiti Sacred Heart Rotating Hub */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-ocean-deep border-2 border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.9)]">
            <TeFitiSymbol size={32} spinSpeed={14} />
          </div>
        </div>

        {/* Layer 5: Dynamic Sparkle Particles on Spin & Land */}
        {sparks.length > 0 && (
          <div className="absolute inset-0 z-30 pointer-events-none">
            {sparks.map((s) => (
              <m.span
                key={s.id}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                  boxShadow: `0 0 10px ${s.color}, 0 0 3px #FFFFFF`,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.3 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            ))}
          </div>
        )}
      </m.div>
    </div>
  );
}


