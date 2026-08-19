import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Sparkles, CheckCircle2 } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import ResultCard from "../components/ResultCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import Navbar from "../components/Navbar.jsx";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function PlayerResult() {
  const { player, updatePlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();
  const [locking, setLocking] = useState(false);

  useEffect(() => {
    if (!player || !player.theme) {
      navigate("/player");
      return;
    }

    // Auto-lock challenge upon reaching result dossier if not yet locked
    if (!player.resultLocked && player.hasSpun && player.gameCode && player.playerId) {
      api.lockResult(player.gameCode, player.playerId)
        .then(() => {
          updatePlayer({ resultLocked: true });
        })
        .catch(() => {});
    }
  }, [player, navigate, updatePlayer]);

  if (!player || !player.theme) return null;

  const handleLock = async () => {
    setLocking(true);
    try {
      await api.lockResult(player.gameCode, player.playerId);
      updatePlayer({ resultLocked: true });
      push("CHALLENGE LOCKED // ALL PARAMETERS RECORDED IN SECTOR", "success");
    } catch (err) {
      push(err.message || "AUTHENTICATION ERROR", "error");
    } finally {
      setLocking(false);
    }
  };

  return (
    <div className="relative min-h-screen px-6 py-28 flex flex-col justify-center items-center">
      <ThreeBackground variant="result" />
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <ResultCard
          playerName={player.playerName}
          theme={player.theme}
          sabotage={player.sabotage}
          locked={player.resultLocked}
        />

        {!player.resultLocked ? (
          <div className="mt-8 flex justify-center">
            <NeonButton
              variant="sunset"
              onClick={handleLock}
              disabled={locking}
              className="!px-9 !py-4 shadow-glow-sunset !text-sm font-black"
            >
              <Lock size={16} />
              {locking ? "LOCKING CHALLENGE..." : "LOCK CHALLENGE"}
            </NeonButton>
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center gap-1.5 text-center">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-palm-bright">
              <CheckCircle2 size={16} /> CHALLENGE RECORDED & LOCKED
            </div>
            <p className="text-xs text-ocean-mist/70 font-body">
              All directives are locked in the sector. You may proceed with building your website!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

