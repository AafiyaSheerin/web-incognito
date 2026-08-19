import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Compass, Sparkles, Lock, ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import GlassCard from "../components/GlassCard.jsx";
import SpinWheel from "../components/SpinWheel.jsx";
import SabotageCard from "../components/SabotageCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import Navbar from "../components/Navbar.jsx";
import { THEMES } from "../utils/themes.js";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import TeFitiSymbol from "../components/TeFitiSymbol.jsx";

export default function PlayerGame() {
  const { player, updatePlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();
  const [phase, setPhase] = useState(() => {
    if (player?.hasSpun && player?.sabotage) return "SABOTAGE_READY";
    if (player?.hasSpun && player?.theme) return "THEME_REVEALED";
    return "SPIN";
  });
  const [wonTheme, setWonTheme] = useState(() => player?.theme || null);
  const [wonSabotage, setWonSabotage] = useState(() => player?.sabotage || null);

  useEffect(() => {
    if (!player) {
      navigate("/player");
      return;
    }
    if (player.hasSpun && player.theme && player.resultLocked) {
      navigate("/player/result");
    }
  }, [player, navigate]);

  if (!player) return null;

  const requestSpin = async () => {
    try {
      const res = await api.spin(player.gameCode, player.playerId);
      setWonSabotage(res.sabotage);
      const themeMeta = THEMES.find((t) => t.name === res.theme.name) || res.theme;
      setWonTheme({ ...themeMeta, ...res.theme });
      return res.theme.name;
    } catch (err) {
      push(err.message || "UNABLE TO RETRIEVE THEME FROM SECTOR", "error");
      throw err;
    }
  };

  const handleLanded = () => {
    updatePlayer({ hasSpun: true, theme: wonTheme, sabotage: wonSabotage });
    setPhase("THEME_REVEALED");
  };

  const ThemeIcon = wonTheme ? Icons[wonTheme.icon] || Icons.Sparkles : Icons.Sparkles;

  return (
    <div className="relative min-h-screen px-6 py-28 flex flex-col items-center">
      <ThreeBackground variant={phase === "SABOTAGE_READY" ? "sabotage" : "game"} />
      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Room & Team Badges */}
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-turquoise/40 bg-turquoise/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-turquoise-bright">
            <span className="w-2 h-2 rounded-full bg-turquoise-bright animate-pulse" />
            ROOM: {player.gameCode}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-sunset-gold/40 bg-sunset-gold/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-sunset-gold font-bold">
            TEAM: {player.playerName}
          </span>
        </div>

        <h1 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-wide text-glow">
          SPIN YOUR THEMES
        </h1>

        <AnimatePresence mode="wait">
          {/* STAGE 1: BRIEFING PANEL ABOVE THE 3D WHEEL -> 3D SPIN WHEEL -> SPIN WHEEL BUTTON */}
          {phase === "SPIN" && (
            <motion.div
              key="spin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="mt-8 flex flex-col items-center"
            >
              {/* MISSION TEXT BOX (MUST BE ABOVE THE WHEEL) */}
              <GlassCard
                glow
                glowColor="turquoise"
                className="w-full max-w-xl p-6 sm:p-7 mb-8 text-left relative overflow-hidden border-2 border-turquoise/40"
              >
                {/* Tropical Shimmer Line */}
                <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-turquoise-bright to-transparent animate-pulse" />

                <div className="flex items-center gap-2 border-b border-turquoise/25 pb-2.5 mb-3 font-display text-sm uppercase tracking-[0.2em] text-sunset-gold font-black">
                  <TeFitiSymbol size={20} spinSpeed={16} />
                  <span>YOUR CHALLENGE</span>
                </div>

                <p className="font-body text-base sm:text-lg font-bold text-white leading-snug">
                  Spin the wheel to receive your website theme.
                </p>

                <p className="mt-2 font-body text-sm sm:text-base text-ocean-mist/90 leading-relaxed">
                  Your assigned theme will determine the visual direction of your frontend challenge.
                </p>

                <div className="mt-4 flex items-center gap-2 font-mono text-[10px] text-ocean-mist/60 uppercase tracking-wider">
                  <Lock size={12} className="text-coral-bright" />
                  <span>SABOTAGE WILL BE REVEALED AFTER THEME ASSIGNMENT</span>
                </div>
              </GlassCard>

              {/* 3D SPIN WHEEL */}
              <SpinWheel
                onRequestSpin={requestSpin}
                onLanded={handleLanded}
                disabled={player.hasSpun}
              />
            </motion.div>
          )}

          {/* STAGE 2: THEME ASSIGNED & READY FOR SABOTAGE REVEAL */}
          {phase === "THEME_REVEALED" && wonTheme && (
            <motion.div
              key="theme"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.55 }}
              className="mt-8 flex flex-col items-center w-full"
            >
              <div className="eyebrow mb-3 text-turquoise-bright flex items-center gap-2 font-bold">
                <Sparkles size={15} />
                <span>CHALLENGE DIRECTIVE // THEME ASSIGNED</span>
              </div>

              <GlassCard glow glowColor="turquoise" className="w-full max-w-md p-8 border-turquoise/50">
                <div
                  className="mx-auto mb-4 flex items-center justify-center w-18 h-18 rounded-2xl border-2 shadow-glow-turquoise"
                  style={{
                    backgroundColor: wonTheme.color,
                    borderColor: "#FFFFFF",
                    color: wonTheme.textColor || "#FFFFFF",
                  }}
                >
                  <ThemeIcon size={34} />
                </div>

                <span className="font-mono text-xs uppercase tracking-widest text-sunset-gold font-bold">
                  THEME ASSIGNED
                </span>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-black text-white tracking-wide text-glow">
                  {wonTheme.name}
                </h2>
                <p className="mt-3 font-body text-sm sm:text-base text-ocean-mist/95 leading-relaxed font-medium">
                  {wonTheme.description}
                </p>
                <p className="mt-2 font-body text-xs text-sunset-gold/90 font-semibold">
                  Your website must follow this visual theme.
                </p>

                <div className="mt-6 pt-4 border-t border-turquoise/20 flex items-center justify-center gap-2 font-mono text-xs text-turquoise-bright font-bold uppercase tracking-wider">
                  <CheckCircle2 size={15} /> STATUS: THEME ASSIGNED
                </div>
              </GlassCard>

              {/* Transition Button to Sabotage Scratch Stage */}
              <div className="mt-8 flex flex-col items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-coral-rose animate-pulse font-bold">
                  [ SABOTAGE SCRATCH CARD READY ]
                </p>
                <NeonButton
                  variant="coral"
                  onClick={() => setPhase("SABOTAGE_READY")}
                  className="!px-8 !py-4 shadow-glow-coral font-black"
                >
                  REVEAL SABOTAGE <ArrowRight size={16} />
                </NeonButton>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: INTERACTIVE CLASSIFIED SCRATCH CARD */}
          {phase === "SABOTAGE_READY" && wonSabotage && (
            <motion.div
              key="sabotage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55 }}
              className="mt-8 flex flex-col items-center w-full"
            >
              <div className="eyebrow mb-3 text-coral flex items-center gap-2 font-bold">
                <ShieldAlert size={15} />
                <span>MYSTERIOUS UNDERWATER ARTIFACT // SCRATCH TO REVEAL</span>
              </div>

              <SabotageCard
                sabotage={wonSabotage}
                onRevealed={async () => {
                  updatePlayer({ theme: wonTheme, sabotage: wonSabotage, hasSpun: true });
                  push("SABOTAGE REVEALED // PREPARING FINAL DOSSIER", "success");
                  try {
                    await api.lockResult(player.gameCode, player.playerId);
                    updatePlayer({ resultLocked: true });
                  } catch (e) {
                    /* fallback handled on result screen */
                  }
                  setTimeout(() => navigate("/player/result"), 1600);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


