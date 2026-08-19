import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, Users, CheckCircle2 } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import GlassCard from "../components/GlassCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import TeFitiSymbol from "../components/TeFitiSymbol.jsx";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function PlayerJoin() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const { setPlayer } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const gameCode = code.trim().toUpperCase();
      await api.getGameByCode(gameCode);
      const res = await api.joinGame(gameCode, name.trim());
      setPlayer({
        playerId: res.playerId,
        playerName: res.playerName,
        gameCode: res.gameCode,
        hasSpun: res.hasSpun,
        resultLocked: res.resultLocked,
        theme: res.theme || null,
        sabotage: res.sabotage || null,
      });

      setAuthenticated(true);
      push(`TEAM CONNECTED // WELCOME ${res.playerName}`, "success");

      setTimeout(() => {
        navigate("/player/game");
      }, 900);
    } catch (err) {
      push(err.message || "INVALID ROOM CODE: UNABLE TO CONNECT TO SECTOR", "error");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
      <ThreeBackground variant="join" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <GlassCard glow glowColor="turquoise" className="p-8 sm:p-9 border-turquoise/40">
          {/* Tropical Cove Header */}
          <div className="text-center mb-7">
            <div className="mx-auto mb-4 flex items-center justify-center w-16 h-16 rounded-3xl bg-ocean-deep/95 border-2 border-emerald-400/60 shadow-[0_0_24px_rgba(16,185,129,0.35)] backdrop-blur-md">
              <TeFitiSymbol size={38} />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wider text-white text-glow">
              TEAM LOGIN
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-ocean-mist/90 font-body">
              Enter your team details to join the challenge.
            </p>
          </div>

          {/* Identification Input Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ocean-mist/80 font-bold"
              >
                <Users size={14} className="text-turquoise-bright" /> TEAM NAME
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={40}
                placeholder="VOYAGERS / WAVE RIDERS"
                className="w-full rounded-xl border border-turquoise/30 bg-ocean-abyssal/90 px-4 py-3.5 font-mono text-sm text-white outline-none focus:border-turquoise-glow focus:shadow-glow-turquoise placeholder:text-ocean-mist/30 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="code"
                className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ocean-mist/80 font-bold"
              >
                <KeyRound size={14} className="text-sunset-gold" /> ROOM CODE
              </label>
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                placeholder="WBI-4827"
                className="w-full rounded-xl border border-turquoise/30 bg-ocean-abyssal/90 px-4 py-3.5 font-mono text-sm tracking-[0.2em] uppercase text-white outline-none focus:border-turquoise-glow focus:shadow-glow-turquoise placeholder:text-ocean-mist/30 transition-all"
              />
            </div>

            <NeonButton
              type="submit"
              variant="primary"
              className="w-full !py-4 font-black shadow-glow-turquoise !text-sm"
              disabled={loading || authenticated}
            >
              {authenticated ? (
                <>
                  <CheckCircle2 size={16} /> TEAM CONNECTED
                </>
              ) : loading ? (
                "CONNECTING TO ROOM..."
              ) : (
                "JOIN ROOM"
              )}
            </NeonButton>
          </form>

          <Link
            to="/"
            className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-ocean-mist/70 hover:text-turquoise-glow transition-colors"
          >
            <ArrowLeft size={13} /> RETURN TO GATEWAY
          </Link>
        </GlassCard>
      </motion.div>
    </div>
  );
}

