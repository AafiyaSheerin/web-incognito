import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Anchor, Compass } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import NeonButton from "../components/NeonButton.jsx";

export default function Landing() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 300),  
      setTimeout(() => setStage(2), 1000), 
      setTimeout(() => setStage(3), 1700), 
      setTimeout(() => setStage(4), 2100), 
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      <ThreeBackground />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 1 ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-turquoise/30 via-ocean/20 to-gold/20 blur-[110px]"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: stage >= 1 ? 1 : 0, opacity: stage >= 1 ? 1 : 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex items-center justify-center w-20 h-20 rounded-full bg-[#04151F] border-2 border-turquoise shadow-[0_0_30px_rgba(0,210,184,0.6)]"
        >
          <img src="/te-fiti.png" alt="Te Fiti" className="w-14 h-14 object-contain animate-pulse" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: stage >= 1 ? 1 : 0, letterSpacing: "0.4em" }}
          transition={{ duration: 0.8 }}
          className="eyebrow mb-4 text-turquoise-soft"
        >
          Frontend Challenge Arena
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl sm:text-7xl font-black tracking-wider text-mist text-glow"
        >
          WEB <span className="text-turquoise">INCOGNITO</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 10 }}
          transition={{ duration: 0.6 }}
          className="mt-5 font-display text-xs sm:text-sm tracking-[0.35em] uppercase text-gold text-glow-gold"
        >
          Unexpected Themes. Unfair Challenges. Unlimited Creativity.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 3 ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-lg text-mist/75 text-sm sm:text-base leading-relaxed"
        >
          Enter the arena, discover your design direction, and face a challenge you never expected.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link to="/admin/login">
            <NeonButton variant="outline">
              <ShieldCheck size={16} /> Admin Login
            </NeonButton>
          </Link>
          <Link to="/player">
            <NeonButton variant="primary">
              <Users size={16} /> Enter As Player
            </NeonButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

