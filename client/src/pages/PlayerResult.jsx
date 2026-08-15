import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ThreeBackground from "../components/ThreeBackground.jsx";
import ResultCard from "../components/ResultCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function PlayerResult() {
  const { player, updatePlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();
  const [locking, setLocking] = useState(false);

  useEffect(() => {
    if (!player || !player.theme) navigate("/player");
  }, [player, navigate]);

  if (!player || !player.theme) return null;

  const handleLock = async () => {
    setLocking(true);
    try {
      await api.lockResult(player.gameCode, player.playerId);
      updatePlayer({ resultLocked: true });
      push("CHALLENGE LOCKED", "success");
    } catch (err) {
      push(err.message || "SERVER ERROR", "error");
    } finally {
      setLocking(false);
    }
  };

  return (
    <div className="relative min-h-screen px-6 py-28">
      <ThreeBackground />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <ResultCard
          playerName={player.playerName}
          theme={player.theme}
          sabotage={player.sabotage}
          locked={player.resultLocked}
        />

        {!player.resultLocked && (
          <div className="mt-8 flex justify-center">
            <NeonButton onClick={handleLock} disabled={locking}>
              {locking ? "Saving..." : "Lock My Challenge"}
            </NeonButton>
          </div>
        )}
      </motion.div>
    </div>
  );
}
