import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";
import GlassCard from "./GlassCard.jsx";

const THRESHOLD = 0.58; // ~60% scratch threshold

export default function SabotageCard({ sabotage, onRevealed }) {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [sparks, setSparks] = useState([]);
  const hasTriggeredRef = useRef(false);

  // Initialize Mysterious Polynesian Coral-Gilded Foil Canvas Surface
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Deep mysterious volcanic & coral gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#1E1018");
    grad.addColorStop(0.5, "#2B1B25");
    grad.addColorStop(1, "#0D0A14");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle Polynesian Wave Pattern Lines
    ctx.strokeStyle = "rgba(6, 182, 212, 0.22)";
    ctx.lineWidth = 1.2;
    for (let i = -rect.height; i < rect.width + rect.height; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + rect.height, rect.height);
      ctx.stroke();
    }

    // Carved Polynesian border frame
    ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(8, 8, rect.width - 16, rect.height - 16);

    // Top Watermark: "CLASSIFIED // SABOTAGE"
    ctx.font = "bold 12px 'Space Grotesk', 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(255, 94, 126, 0.85)";
    ctx.textAlign = "center";
    ctx.fillText("CLASSIFIED SABOTAGE DIRECTIVE", rect.width / 2, 44);

    // Huge Obvious "SCRATCH TO REVEAL" Center Stamp
    ctx.font = "900 22px 'Space Grotesk', 'Outfit', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(6, 182, 212, 0.95)";
    ctx.shadowBlur = 14;
    ctx.fillText("SCRATCH TO REVEAL", rect.width / 2, rect.height / 2);

    ctx.font = "600 11px 'Outfit', sans-serif";
    ctx.fillStyle = "rgba(224, 242, 254, 0.75)";
    ctx.shadowBlur = 0;
    ctx.fillText("[ DRAG CURSOR OR TOUCH ACROSS CARD ]", rect.width / 2, rect.height / 2 + 28);
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  // Calculate percentage of cleared scratch area
  const checkPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredRef.current) return;
    const ctx = canvas.getContext("2d");
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imgData.data;
    let transparent = 0;
    const total = pixels.length / 4;

    // Sample every 16th pixel for high performance
    for (let i = 3; i < pixels.length; i += 64) {
      if (pixels[i] === 0) transparent++;
    }

    const currentPercent = Math.min(100, Math.round((transparent / (total / 16)) * 100));
    setScratchedPercent(currentPercent);

    if (currentPercent >= THRESHOLD * 100 && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      setIsUnlocked(true);
      onRevealed?.();
    }
  }, [onRevealed]);

  // Pointer Scratch Handlers (Unified Mouse + Mobile Touch Drag)
  const scratch = (e) => {
    if (!isScratching || hasTriggeredRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();

    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    if (!clientX || !clientY) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    // Bioluminescent sparks along scratch path
    if (Math.random() > 0.35) {
      const sparkColors = ["#00F5D4", "#FF5E7E", "#FBBF24", "#38BDF8", "#FFFFFF"];
      const sparkId = Date.now() + Math.random();
      setSparks((prev) => [
        ...prev.slice(-14),
        {
          id: sparkId,
          x: x + (Math.random() * 20 - 10),
          y: y + (Math.random() * 20 - 10),
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        },
      ]);
    }

    checkPercentage();
  };

  const handlePointerDown = (e) => {
    setIsScratching(true);
    e.target.setPointerCapture?.(e.pointerId);
    scratch(e);
  };

  const handlePointerMove = (e) => {
    if (isScratching) scratch(e);
  };

  const handlePointerUp = () => {
    setIsScratching(false);
  };

  return (
    <div className="w-full max-w-lg mx-auto select-none">
      {/* Decryption Telemetry Bar */}
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-ocean-mist/80">
        <div className="flex items-center gap-2">
          {isUnlocked ? (
            <Unlock size={14} className="text-turquoise-bright animate-bounce" />
          ) : (
            <Lock size={14} className="text-coral-rose animate-pulse" />
          )}
          <span className="tracking-widest uppercase font-bold">
            {isUnlocked ? "SABOTAGE REVEALED" : `REVEALING... ${scratchedPercent}%`}
          </span>
        </div>
        <span className="text-[10px] text-ocean-mist/60 font-mono">THRESHOLD: 60%</span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-2 w-full rounded-full bg-ocean-deep border border-turquoise/30 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            isUnlocked
              ? "bg-gradient-to-r from-turquoise via-turquoise-bright to-turquoise"
              : "bg-gradient-to-r from-coral to-sunset"
          }`}
          animate={{ width: `${isUnlocked ? 100 : scratchedPercent}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Interactive Card Stage */}
      <GlassCard
        glow
        glowColor={isUnlocked ? "turquoise" : "coral"}
        className="relative overflow-hidden p-0 h-[285px] sm:h-[295px] border-2 border-turquoise/50"
      >
        {/* Layer A: Hidden Sabotage Rule (Underneath) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#140815] via-[#0D0510] to-[#050208] p-7 flex flex-col justify-between items-center text-center">
          {/* Card Header */}
          <div className="flex items-center justify-center w-full border-b border-coral/30 pb-2">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-bold flex items-center gap-1.5">
              <ShieldAlert size={14} />
              SABOTAGE
            </span>
          </div>

          {/* Large Sabotage Title & Rule */}
          <div className="my-auto px-2">
            <h3 className="font-display text-2xl sm:text-3xl font-black tracking-wide text-white text-glow-coral uppercase">
              {sabotage?.title || "SABOTAGE DIRECTIVE"}
            </h3>
            <p className="mt-3 font-body text-sm sm:text-base text-ocean-mist leading-relaxed max-w-md font-medium">
              {sabotage?.description || "Challenge parameters loaded."}
            </p>
          </div>

          {/* Status Footer */}
          <div className="flex items-center gap-2 pt-2 border-t border-turquoise/30 w-full justify-center">
            <CheckCircle2 size={16} className="text-turquoise-bright" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-turquoise-bright font-bold">
              STATUS: ACTIVE
            </span>
          </div>
        </div>

        {/* Layer B: Scratchable HTML5 Canvas Foil (Top Layer) */}
        <AnimatePresence>
          {!isUnlocked && (
            <motion.div
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 cursor-crosshair touch-none"
              style={{ touchAction: "none" }}
            >
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full h-full block"
              />

              {/* Spark Flares along scratch path */}
              {sparks.map((s) => (
                <span
                  key={s.id}
                  className="absolute w-2.5 h-2.5 rounded-full pointer-events-none"
                  style={{
                    left: s.x,
                    top: s.y,
                    backgroundColor: s.color,
                    boxShadow: `0 0 10px ${s.color}, 0 0 4px #FFFFFF`,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
}

