import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Sparkles,
  CheckCircle2,
  Clock,
  Search,
  Download,
  Play,
  Square,
  RotateCcw,
  Compass,
  ShieldAlert,
  Activity,
  Layers,
  Lock,
} from "lucide-react";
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
      push(err.message || "Failed to retrieve telemetry data.", "error");
    }
  }, [game, admin, push]);

  // Real-time Socket.IO subscription
  useEffect(() => {
    if (!game || !admin) return;
    subscribeAdminToGame(admin.token, game._id);
    const socket = getSocket();

    const onJoined = (p) => {
      push(`TEAM CONNECTED // ${p.playerName} joined the room.`, "info");
      refreshPlayers();
    };
    const onSpinning = (p) => push(`WHEEL SPIN // ${p.playerName} is spinning wheel...`, "info");
    const onResult = (p) => {
      push(`THEME ASSIGNED // ${p.playerName} received ${p.theme.name}.`, "success");
      refreshPlayers();
    };
    const onLocked = (p) => {
      push(`CHALLENGE LOCKED // ${p.playerName} committed build directive.`, "success");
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
      push(`NEW EXPEDITION ROOM INITIALIZED // ROOM CODE: ${data.game.gameCode}`, "success");
    } catch (err) {
      push(err.message || "Failed to initialize new expedition room.", "error");
    } finally {
      setCreating(false);
    }
  };

  const handleStatusAction = async (action) => {
    try {
      const data = await api.updateGameStatus(game._id, action, admin.token);
      setGame(data.game);
      push(`CHALLENGE STATUS UPDATED: ${action === "START" ? "ROUND STARTED" : action === "END" ? "CHALLENGE ENDED" : "ROOM RESET"}`, "success");
      if (action === "RESET") setPlayers([]);
    } catch (err) {
      push(err.message || "Admin control execution failed.", "error");
    } finally {
      setConfirmAction(null);
    }
  };

  const handleExport = async () => {
    try {
      await api.exportResults(game._id, game.gameCode, admin.token);
      push("EXPEDITION RESULTS CSV EXPORTED", "success");
    } catch {
      push("Export operation failed.", "error");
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
      <ThreeBackground variant="admin" />
      <Navbar />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Island Command Center Title & Quick Actions */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-turquoise/25 pb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-turquoise-bright font-bold">
              <Compass size={15} className="animate-spin text-sunset-gold" style={{ animationDuration: "16s" }} />
              <span>ISLAND COMMAND CENTER // LEVEL 5</span>
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-black text-white tracking-wide text-glow">
              WEB INCOGNITO <span className="text-turquoise-glow font-mono text-xl sm:text-2xl">// COMMAND CENTER</span>
            </h1>
          </div>

          {game && (
            <div className="flex flex-wrap items-center gap-3">
              {game.status === "WAITING" && (
                <NeonButton variant="emerald" onClick={() => handleStatusAction("START")} className="!text-xs !py-2.5">
                  <Play size={14} /> START ROUND
                </NeonButton>
              )}
              {game.status !== "ENDED" && (
                <NeonButton variant="danger" onClick={() => setConfirmAction("END")} className="!text-xs !py-2.5">
                  <Square size={14} /> END CHALLENGE
                </NeonButton>
              )}
              <NeonButton variant="ghost" onClick={() => setConfirmAction("RESET")} className="!text-xs !py-2.5">
                <RotateCcw size={14} /> RESET ROUND
              </NeonButton>
            </div>
          )}
        </div>

        {!game ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-6 py-20 text-center"
          >
            <div className="flex items-center justify-center w-18 h-18 rounded-2xl bg-turquoise/15 border-2 border-turquoise shadow-glow-turquoise">
              <Compass size={32} className="text-sunset-gold animate-spin" style={{ animationDuration: "20s" }} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-black text-white">NO ACTIVE CHALLENGE ROOM DEPLOYED</h2>
              <p className="mt-2 text-ocean-mist/80 text-sm max-w-md">
                Initialize a new tropical expedition room to generate a room code and monitor live team challenge assignments.
              </p>
            </div>
            <NeonButton variant="primary" onClick={handleCreateGame} disabled={creating} className="!px-9 !py-4 font-black shadow-glow-turquoise">
              {creating ? "INITIALIZING ROOM..." : "INITIALIZE NEW ROOM"}
            </NeonButton>
          </motion.div>
        ) : (
          <>
            {/* Room Status & Code */}
            <div className="mb-8 grid gap-6 md:grid-cols-[auto_1fr] items-start">
              <GameCodeCard code={game.gameCode} />
              <GlassCard glow glowColor="turquoise" className="p-6 h-full flex flex-col justify-center gap-3">
                <div className="flex items-center justify-between border-b border-turquoise/20 pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ocean-mist/70">
                    ROOM STATUS
                  </span>
                  <span className="font-mono text-xs font-bold text-turquoise-bright bg-turquoise/15 border border-turquoise/40 px-3 py-1 rounded-lg">
                    {game.status}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-sunset-gold" />
                  <span className="font-mono text-xs text-ocean-mist/80">
                    ROOM CREATED: {new Date(game.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldAlert size={14} className="text-coral-bright" />
                  <span className="font-mono text-xs text-ocean-mist/80">
                    ACTIVE PROTOCOL: 3D-TROPICAL-CHALLENGE
                  </span>
                </div>
              </GlassCard>
            </div>

            {/* Live Challenge Stats */}
            <div className="mb-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard label="PLAYERS" value={stats.total} icon={Users} accent="text-white" glowColor="turquoise" />
              <StatsCard label="THEMES ASSIGNED" value={stats.spun} icon={Sparkles} accent="text-sunset-gold" glowColor="amber" />
              <StatsCard label="COMPLETED" value={stats.completed} icon={CheckCircle2} accent="text-palm-bright" glowColor="emerald" />
              <StatsCard label="WAITING" value={stats.waiting} icon={Clock} accent="text-coral-rose" glowColor="coral" />
            </div>

            {/* Team Monitor & Theme Distribution */}
            <div className="mb-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
              {/* Team Roster */}
              <GlassCard glow glowColor="turquoise" className="p-6">
                <div className="mb-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-turquoise-bright font-bold">
                    <Activity size={14} />
                    <span>TEAM MONITOR</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ocean-mist/50" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Filter team..."
                        className="rounded-lg border border-turquoise/30 bg-ocean-abyssal/80 py-2 pl-8 pr-3 font-mono text-xs text-white outline-none focus:border-turquoise-glow placeholder:text-ocean-mist/30"
                      />
                    </div>
                    <select
                      value={themeFilter}
                      onChange={(e) => setThemeFilter(e.target.value)}
                      className="rounded-lg border border-turquoise/30 bg-ocean-abyssal/80 px-3 py-2 font-mono text-xs text-white outline-none focus:border-turquoise-glow"
                    >
                      <option value="ALL">ALL THEMES</option>
                      {themeOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-lg border border-turquoise/30 bg-ocean-abyssal/80 px-3 py-2 font-mono text-xs text-white outline-none focus:border-turquoise-glow"
                    >
                      <option value="ALL">ALL STATUSES</option>
                      <option value="WAITING">WAITING</option>
                      <option value="SPUN">SPUN</option>
                      <option value="COMPLETED">LOCKED</option>
                    </select>
                    <NeonButton variant="outline" onClick={handleExport} className="!px-3.5 !py-2 !text-[11px] font-mono">
                      <Download size={13} /> EXPORT CSV
                    </NeonButton>
                  </div>
                </div>
                <PlayerTable players={filteredPlayers} />
              </GlassCard>

              {/* Theme Frequency Intelligence */}
              <GlassCard glow glowColor="turquoise" className="p-6">
                <ThemeChart data={themeDistribution} />
              </GlassCard>
            </div>
          </>
        )}
      </div>

      <ConfirmDialog
        open={!!confirmAction}
        title={confirmAction === "END" ? "END ACTIVE CHALLENGE?" : "RESET ROOM DATA?"}
        description={
          confirmAction === "END"
            ? "End the challenge for all active teams. No new themes can be spun. This action cannot be undone."
            : "Reset all authenticated teams and challenge records for this room. This cannot be undone."
        }
        confirmLabel={confirmAction === "END" ? "END CHALLENGE" : "RESET ROOM"}
        onConfirm={() => handleStatusAction(confirmAction)}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}

