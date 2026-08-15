import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Sparkles, CheckCircle2, Clock, Search, Download, Play, Square, RotateCcw } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import Navbar from "../components/Navbar.jsx";
import GlassCard from "../components/GlassCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import GameCodeCard from "../components/GameCodeCard.jsx";
import StatsCard from "../components/StatsCard.jsx";
import ThemeChart from "../components/ThemeChart.jsx";
import PlayerTable from "../components/PlayerTable.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { api } from "../services/api.js";
import { getSocket, subscribeAdminToGame, unsubscribeAdminFromGame } from "../services/socket.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function AdminDashboard() {
  const { admin } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const [game, setGame] = useState(null);
  const [players, setPlayers] = useState([]);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [themeFilter, setThemeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [confirmAction, setConfirmAction] = useState(null); // "END" | "RESET" | null

  useEffect(() => {
    if (!admin) navigate("/admin/login");
  }, [admin, navigate]);

  const refreshPlayers = useCallback(async () => {
    if (!game) return;
    try {
      const data = await api.listPlayers(game._id, admin.token);
      setPlayers(data.players);
    } catch (err) {
      push(err.message || "Could not refresh players.", "error");
    }
  }, [game, admin, push]);

  // Real-time subscription
  useEffect(() => {
    if (!game || !admin) return;
    subscribeAdminToGame(admin.token, game._id);
    const socket = getSocket();

    const onJoined = (p) => {
      push(`${p.playerName} entered the arena.`, "info");
      refreshPlayers();
    };
    const onSpinning = (p) => push(`${p.playerName} is spinning...`, "info");
    const onResult = (p) => {
      push(`${p.playerName} received ${p.theme.name}.`, "success");
      refreshPlayers();
    };
    const onLocked = (p) => {
      push(`${p.playerName} locked their challenge.`, "success");
      refreshPlayers();
    };

    socket.on("playerJoined", onJoined);
    socket.on("playerSpinning", onSpinning);
    socket.on("playerResult", onResult);
    socket.on("playerLocked", onLocked);

    return () => {
      socket.off("playerJoined", onJoined);
      socket.off("playerSpinning", onSpinning);
      socket.off("playerResult", onResult);
      socket.off("playerLocked", onLocked);
      unsubscribeAdminFromGame(game._id);
    };
  }, [game, admin, push, refreshPlayers]);

  const handleCreateGame = async () => {
    setCreating(true);
    try {
      const data = await api.createGame(admin.token);
      setGame(data.game);
      setPlayers([]);
      push(`Game ${data.game.gameCode} is live.`, "success");
    } catch (err) {
      push(err.message || "Could not create game.", "error");
    } finally {
      setCreating(false);
    }
  };

  const handleStatusAction = async (action) => {
    try {
      const data = await api.updateGameStatus(game._id, action, admin.token);
      setGame(data.game);
      push(`Game ${action === "START" ? "started" : action === "END" ? "ended" : "reset"}.`, "success");
      if (action === "RESET") setPlayers([]);
    } catch (err) {
      push(err.message || "Action failed.", "error");
    } finally {
      setConfirmAction(null);
    }
  };

  const handleExport = async () => {
    try {
      await api.exportResults(game._id, game.gameCode, admin.token);
    } catch {
      push("Export failed.", "error");
    }
  };

  const stats = useMemo(() => {
    const total = players.length;
    const spun = players.filter((p) => p.hasSpun).length;
    const completed = players.filter((p) => p.resultLocked).length;
    const waiting = total - spun;
    return { total, spun, completed, waiting };
  }, [players]);

  const themeDistribution = useMemo(() => {
    const dist = {};
    players.forEach((p) => {
      if (p.theme?.name) dist[p.theme.name] = (dist[p.theme.name] || 0) + 1;
    });
    return dist;
  }, [players]);

  const themeOptions = useMemo(
    () => Array.from(new Set(players.map((p) => p.theme?.name).filter(Boolean))),
    [players]
  );

  const filteredPlayers = useMemo(() => {
    return players.filter((p) => {
      const matchesSearch = p.playerName.toLowerCase().includes(search.toLowerCase());
      const matchesTheme = themeFilter === "ALL" || p.theme?.name === themeFilter;
      const status = p.resultLocked ? "COMPLETED" : p.hasSpun ? "SPUN" : "WAITING";
      const matchesStatus = statusFilter === "ALL" || status === statusFilter;
      return matchesSearch && matchesTheme && matchesStatus;
    });
  }, [players, search, themeFilter, statusFilter]);

  if (!admin) return null;

  return (
    <div className="relative min-h-screen px-6 pb-20 pt-28">
      <ThreeBackground />
      <Navbar />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="eyebrow">Control Room</p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl text-mist text-glow">WEB INCOGNITO</h1>
          </div>
          {game && (
            <div className="flex flex-wrap gap-3">
              {game.status === "WAITING" && (
                <NeonButton variant="outline" onClick={() => handleStatusAction("START")}>
                  <Play size={14} /> Start Game
                </NeonButton>
              )}
              {game.status !== "ENDED" && (
                <NeonButton variant="danger" onClick={() => setConfirmAction("END")}>
                  <Square size={14} /> End Game
                </NeonButton>
              )}
              <NeonButton variant="ghost" onClick={() => setConfirmAction("RESET")}>
                <RotateCcw size={14} /> Reset Game
              </NeonButton>
            </div>
          )}
        </div>

        {!game ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-6 py-20">
            <p className="text-mist/60 text-sm">No active session. Spin one up to get a game code.</p>
            <NeonButton onClick={handleCreateGame} disabled={creating}>
              {creating ? "Creating..." : "Create New Game"}
            </NeonButton>
          </motion.div>
        ) : (
          <>
            <div className="mb-8 grid gap-6 md:grid-cols-[auto_1fr] items-start">
              <GameCodeCard code={game.gameCode} />
              <GlassCard className="p-6 h-full flex flex-col justify-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-mist/40">Status</span>
                  <span className="font-display text-sm text-pink-soft">{game.status}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-mist/40" />
                  <span className="text-xs text-mist/50">
                    Created {new Date(game.createdAt).toLocaleString()}
                  </span>
                </div>
              </GlassCard>
            </div>

            <div className="mb-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard label="Total Players" value={stats.total} icon={Users} />
              <StatsCard label="Spun" value={stats.spun} icon={Sparkles} accent="text-violet" />
              <StatsCard label="Completed" value={stats.completed} icon={CheckCircle2} accent="text-emerald-300" />
              <StatsCard label="Waiting" value={stats.waiting} icon={Clock} accent="text-amber-300" />
            </div>

            <div className="mb-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <GlassCard className="p-6">
                <div className="mb-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <p className="eyebrow">Real-Time Monitoring</p>
                  <div className="flex flex-wrap gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-mist/30" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search player..."
                        className="rounded-full border border-line bg-void/60 py-2 pl-8 pr-3 text-xs text-mist outline-none focus:border-pink/50 placeholder:text-mist/25"
                      />
                    </div>
                    <select
                      value={themeFilter}
                      onChange={(e) => setThemeFilter(e.target.value)}
                      className="rounded-full border border-line bg-void/60 px-3 py-2 text-xs text-mist outline-none focus:border-pink/50"
                    >
                      <option value="ALL">All Themes</option>
                      {themeOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-full border border-line bg-void/60 px-3 py-2 text-xs text-mist outline-none focus:border-pink/50"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="WAITING">Waiting</option>
                      <option value="SPUN">Spun</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                    <NeonButton variant="outline" onClick={handleExport} className="!px-4 !py-2 !text-[11px]">
                      <Download size={13} /> Export
                    </NeonButton>
                  </div>
                </div>
                <PlayerTable players={filteredPlayers} />
              </GlassCard>

              <GlassCard className="p-6">
                <ThemeChart data={themeDistribution} />
              </GlassCard>
            </div>
          </>
        )}
      </div>

      <ConfirmDialog
        open={!!confirmAction}
        title={confirmAction === "END" ? "End This Game?" : "Reset This Game?"}
        description={
          confirmAction === "END"
            ? "Players will no longer be able to join or spin. This cannot be undone."
            : "This clears all players and results for this session. This cannot be undone."
        }
        confirmLabel={confirmAction === "END" ? "End Game" : "Reset Game"}
        onConfirm={() => handleStatusAction(confirmAction)}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
