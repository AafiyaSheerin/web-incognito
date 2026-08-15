import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, UserRound } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import GlassCard from "../components/GlassCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function PlayerJoin() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const { setPlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const gameCode = code.trim().toUpperCase();
      await api.getGameByCode(gameCode); // validates code / not-ended before we ask for a name
      const res = await api.joinGame(gameCode, name.trim());
      setPlayer({
        playerId: res.playerId,
        playerName: res.playerName,
        gameCode: res.gameCode,
        hasSpun: res.hasSpun,
        resultLocked: res.resultLocked,
        theme: null,
        sabotage: null,
      });
      push(`Welcome, ${res.playerName}. The arena awaits.`, "success");
      navigate("/player/game");
    } catch (err) {
      push(err.message || "SERVER ERROR", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6">
      <ThreeBackground />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <GlassCard glow className="w-full max-w-sm p-8">
          <p className="eyebrow text-center mb-2">Player Access</p>
          <h1 className="font-display text-center text-xl text-mist mb-8">Enter The Incognito Arena</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mist/50">
                <UserRound size={13} /> Your Name
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={40}
                placeholder="Aafiya"
                className="w-full rounded-lg border border-line bg-void/60 px-4 py-3 text-sm text-mist outline-none focus:border-pink/60 placeholder:text-mist/25"
              />
            </div>
            <div>
              <label htmlFor="code" className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mist/50">
                <KeyRound size={13} /> Game Code
              </label>
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                placeholder="WBI-4827"
                className="w-full rounded-lg border border-line bg-void/60 px-4 py-3 font-mono text-sm tracking-widest text-mist outline-none focus:border-pink/60 placeholder:text-mist/25"
              />
            </div>

            <NeonButton type="submit" className="w-full" disabled={loading}>
              {loading ? "Joining..." : "Enter The Arena"}
            </NeonButton>
          </form>

          <Link to="/" className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-mist/40 hover:text-pink-soft transition-colors">
            <ArrowLeft size={13} /> Back To Home
          </Link>
        </GlassCard>
      </motion.div>
    </div>
  );
}
