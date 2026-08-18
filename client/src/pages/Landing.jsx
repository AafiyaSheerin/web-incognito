import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Users, Sparkles } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import NeonButton from "../components/NeonButton.jsx";
import TeFitiSymbol from "../components/TeFitiSymbol.jsx";

export default function Landing() {
  const [stage, setStage] = useState(0);
  const [isEntering, setIsEntering] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 200),
      setTimeout(() => setStage(2), 650),
      setTimeout(() => setStage(3), 1150),
      setTimeout(() => setStage(4), 1650),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleEnterTeam = () => {
    setIsEntering(true);
    setTimeout(() => {
      navigate("/player");
    }, 750);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      <ThreeBackground variant="landing" />

      {/* Entering Challenge Ocean Wave Shimmer Overlay */}
      <AnimatePresence>
        {isEntering && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-ocean-abyssal/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "85%" }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="h-1.5 rounded-full bg-gradient-to-r from-turquoise via-sunset to-coral shadow-glow-turquoise"
            />
            <div className="mt-4 font-mono text-sm tracking-[0.35em] text-turquoise-glow uppercase animate-pulse font-bold">
              JOINING TROPICAL EXPEDITION...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        {/* Sacred Heart of Te Fiti Polynesian Spiral Insignia */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: stage >= 1 ? 1 : 0, opacity: stage >= 1 ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center justify-center w-20 h-20 rounded-3xl bg-ocean-deep/95 border-2 border-emerald-400/70 shadow-[0_0_30px_rgba(16,185,129,0.45)] backdrop-blur-md"
        >
          <TeFitiSymbol size={50} />
        </motion.div>

        {/* Sub-Heading Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : -10 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-abyssal/90 border border-turquoise/40 text-turquoise-bright font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] font-bold shadow-lg backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-turquoise-bright animate-ping" />
          <span>AN INTERACTIVE FRONTEND CHALLENGE</span>
        </motion.div>

        {/* Main Brand Title — STRICTLY: WEB INCOGNITO */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 15 }}
          transition={{ duration: 0.6 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-wider text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          WEB <span className="text-turquoise-glow drop-shadow-[0_0_24px_rgba(0,245,212,0.7)]">INCOGNITO</span>
        </motion.h1>

        {/* Hero Mission Statement Card for 100% Crisp Legibility */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 12 }}
          transition={{ duration: 0.6 }}
          className="mt-6 w-full max-w-xl rounded-2xl bg-ocean-abyssal/75 border border-turquoise/30 px-6 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.7)] backdrop-blur-md text-center"
        >
          <p className="font-display text-sm sm:text-base tracking-[0.25em] uppercase text-sunset-gold font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            DISCOVER YOUR THEME. REVEAL YOUR SABOTAGE.
          </p>

          <p className="mt-2.5 font-body text-slate-100 text-sm sm:text-[15px] font-medium leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
            Enter the challenge room, spin the 3D tropical artifact wheel to receive your website theme, scratch to reveal classified sabotages, and lock your build.
          </p>
        </motion.div>

        {/* Primary Action Role Buttons — EXACT LABELS: TEAM LOGIN & ADMIN LOGIN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4"
        >
          <NeonButton
            variant="primary"
            onClick={handleEnterTeam}
            className="!px-10 !py-4 text-sm font-black shadow-glow-turquoise"
          >
            <Users size={16} /> TEAM LOGIN
          </NeonButton>

          <Link to="/admin/login">
            <NeonButton variant="outline" className="!px-8 !py-4 text-xs font-bold bg-ocean-abyssal/80 backdrop-blur-md">
              <ShieldAlert size={15} className="text-sunset-gold" /> ADMIN LOGIN
            </NeonButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}


