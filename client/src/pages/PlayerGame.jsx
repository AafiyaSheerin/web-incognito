import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import GlassCard from "../components/GlassCard.jsx";
import SpinWheel from "../components/SpinWheel.jsx";
import SabotageCard from "../components/SabotageCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import { THEMES } from "../utils/themes.js";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function PlayerGame() {
  const { player, updatePlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();
  const [phase, setPhase] = useState(player?.hasSpun ? "DONE" : "SPIN");
  const [wonTheme, setWonTheme] = useState(null);
  const [wonSabotage, setWonSabotage] = useState(null);

  useEffect(() => {
    if (!player) {
      navigate("/player");
      return;
    }
    if (player.hasSpun && player.theme) {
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
      push(err.message || "OCEAN SERVER ERROR", "error");
      throw err;
    }
  };

  const handleLanded = () => {
    updatePlayer({ hasSpun: true, theme: wonTheme, sabotage: wonSabotage });
    setPhase("THEME_REVEALED");
  };

  const ThemeIcon = wonTheme ? Icons[wonTheme.icon] || Icons.Sparkles : Icons.Sparkles;

  return (
    <div className="relative min-h-screen px-6 py-28">
      <ThreeBackground />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="eyebrow text-turquoise">Game Code: {player.gameCode}</p>
        <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-mist text-glow">
          Welcome, {player.playerName}
        </h1>

        <AnimatePresence mode="wait">
          {phase === "SPIN" && (
            <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-10">
              <GlassCard className="mx-auto mb-10 max-w-md p-6 border-turquoise/30">
                <p className="eyebrow text-gold text-glow-gold mb-2">Your Mission</p>
                <p className="text-sm text-mist/80 leading-relaxed">
                  Your theme is unknown. Your constraint is hidden. Your creativity is the only way out.
                </p>
              </GlassCard>
              <SpinWheel onRequestSpin={requestSpin} onLanded={handleLanded} disabled={player.hasSpun} />
            </motion.div>
          )}

          {phase === "THEME_REVEALED" && wonTheme && (
            <motion.div key="theme" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-12">
              <p className="eyebrow text-gold mb-6">Your Theme Has Been Revealed</p>
              <GlassCard glow className="mx-auto max-w-sm p-8 border-turquoise/40">
                <ThemeIcon className="mx-auto mb-4 text-turquoise" size={36} />
                <h2 className="font-display text-2xl text-mist text-glow">{wonTheme.name}</h2>
                <p className="mt-3 text-sm text-mist/75">{wonTheme.description}</p>
              </GlassCard>

              <p className="mt-10 font-display text-sm tracking-widest text-turquoise uppercase animate-flicker">
                Something Else Is Waiting...
              </p>
              <NeonButton className="mt-5" onClick={() => setPhase("SABOTAGE_READY")}>
                Reveal Sabotage
              </NeonButton>
            </motion.div>
          )}

          {phase === "SABOTAGE_READY" && wonSabotage && (
            <motion.div key="sabotage" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-12">
              <SabotageCard
                sabotage={wonSabotage}
                onRevealed={() => {
                  updatePlayer({ theme: wonTheme, sabotage: wonSabotage, hasSpun: true });
                  setTimeout(() => navigate("/player/result"), 900);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

