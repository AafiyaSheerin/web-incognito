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
  Plus,
  ChevronDown,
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
import LoadingScreen from "../components/LoadingScreen.jsx";
import { api } from "../services/api.js";
import { getSocket, subscribeAdminToGame, unsubscribeAdminFromGame } from "../services/socket.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ACTIVE_GAME_KEY = "wi_active_game_id";

export default function AdminDashboard() {
  const { admin } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [myGames, setMyGames] = useState([]);
  const [game, setGame] = useState(null);
  const [players, setPlayers] = useState([]);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [themeFilter, setThemeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [confirmAction, setConfirmAction] = useState(null); // "END" | "RESET" | "NEW_ROOM" | null

  useEffect(() => {
    if (!admin) {
      navigate("/admin/login");
    }
  }, [admin, navigate]);

  // Initial load: Fetch all admin games and restore the active session
  useEffect(() => {
    if (!admin) return;

    let isMounted = true;
    async function loadAdminSessions() {
      try {
        setLoadingInitial(true);
        const data = await api.listMyGames(admin.token);
        if (!isMounted) return;

        const gamesList = data.games || [];
        setMyGames(gamesList);

        if (gamesList.length > 0) {
          const storedId = localStorage.getItem(ACTIVE_GAME_KEY);
          const activeOrMatched =
            gamesList.find((g) => g._id === storedId) ||
            gamesList.find((g) => g.status === "ACTIVE" || g.status === "WAITING") ||
            gamesList[0];

          if (activeOrMatched) {
            setGame(activeOrMatched);
            localStorage.setItem(ACTIVE_GAME_KEY, activeOrMatched._id);
          }
        }
      } catch (err) {
        push(err.message || "Failed to load active expedition sessions.", "error");
      } finally {
        if (isMounted) setLoadingInitial(false);
      }
    }

    loadAdminSessions();
    return () => {
      isMounted = false;
    };
  }, [admin, push]);

  const refreshPlayers = useCallback(
    async (gameId = game?._id) => {
      if (!gameId || !admin?.token) return;
      try {
        const data = await api.listPlayers(gameId, admin.token);
        setPlayers(data.players || []);
      } catch (err) {
        push(err.message || "Failed to retrieve telemetry data.", "error");
      }
    },
    [game?._id, admin?.token, push]
  );

  // Fetch players whenever active game changes
  useEffect(() => {
    if (game?._id) {
      refreshPlayers(game._id);
    }
  }, [game?._id, refreshPlayers]);

  // Real-time Socket.IO subscription
  useEffect(() => {
    if (!game?._id || !admin?.token) return;
    const currentGameId = game._id;

    subscribeAdminToGame(admin.token, currentGameId);
    const socket = getSocket();

    const onJoined = (p) => {
      push(`TEAM CONNECTED // ${p.playerName} joined the room.`, "info");
      refreshPlayers(currentGameId);
    };
    const onSpinning = (p) => push(`WHEEL SPIN // ${p.playerName} is spinning wheel...`, "info");
    const onResult = (p) => {
      push(`THEME ASSIGNED // ${p.playerName} received ${p.theme.name}.`, "success");
      refreshPlayers(currentGameId);
    };
    const onLocked = (p) => {
      push(`CHALLENGE LOCKED // ${p.playerName} committed build directive.`, "success");
      refreshPlayers(currentGameId);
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
      unsubscribeAdminFromGame(currentGameId);
    };
  }, [game?._id, admin?.token, push, refreshPlayers]);

  const handleCreateGame = async () => {
    setCreating(true);
    try {
      const data = await api.createGame(admin.token);
      setGame(data.game);
      setMyGames((prev) => [data.game, ...prev.filter((g) => g._id !== data.game._id)]);
      localStorage.setItem(ACTIVE_GAME_KEY, data.game._id);
      setPlayers([]);
      push(`NEW EXPEDITION ROOM INITIALIZED // ROOM CODE: ${data.game.gameCode}`, "success");
    } catch (err) {
      push(err.message || "Failed to initialize new expedition room.", "error");
    } finally {
      setCreating(false);
      setConfirmAction(null);
    }
  };

  const handleSelectGame = (selectedId) => {
    const selected = myGames.find((g) => g._id === selectedId);
    if (selected) {
      setGame(selected);
      localStorage.setItem(ACTIVE_GAME_KEY, selected._id);
      push(`SWITCHED TO ROOM // ${selected.gameCode}`, "info");
    }
  };

  const handleStatusAction = async (action) => {
    if (!game) return;
    try {
      const data = await api.updateGameStatus(game._id, action, admin.token);
      setGame(data.game);
      setMyGames((prev) => prev.map((g) => (g._id === data.game._id ? data.game : g)));
      push(
        `CHALLENGE STATUS UPDATED: ${
          action === "START" ? "ROUND STARTED" : action === "END" ? "CHALLENGE ENDED" : "ROOM RESET"
        }`,
        "success"
      );
      if (action === "RESET") setPlayers([]);
    } catch (err) {
      push(err.message || "Admin control execution failed.", "error");
    } finally {
      setConfirmAction(null);
    }
  };

  const handleAdminLockPlayer = async (playerId) => {
    if (!game || !admin?.token) return;
    try {
      await api.adminLockPlayer(game._id, playerId, admin.token);
      push("PLAYER CHALLENGE MANUALLY LOCKED", "success");
      refreshPlayers(game._id);
    } catch (err) {
      push(err.message || "Failed to lock player challenge.", "error");
    }
  };

  const handleExport = async () => {
    if (!game) return;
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

  if (loadingInitial) {
    return <LoadingScreen label="CONNECTING TO COMMAND CENTER..." />;
  }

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

          <div className="flex flex-wrap items-center gap-3">
            {/* Session Switcher if multiple rooms exist */}
            {myGames.length > 1 && (
              <div className="relative">
                <select
                  value={game?._id || ""}
                  onChange={(e) => handleSelectGame(e.target.value)}
                  className="appearance-none rounded-xl border border-turquoise/40 bg-ocean-abyssal/90 px-4 py-2.5 pr-8 font-mono text-xs text-turquoise-bright font-bold outline-none focus:border-turquoise-glow focus:shadow-glow-turquoise"
                >
                  {myGames.map((g) => (
                    <option key={g._id} value={g._id} className="bg-ocean-abyssal text-white">
                      ROOM {g.gameCode} ({g.status})
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-turquoise-bright" />
              </div>
            )}

            {game && (
              <>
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
              </>
            )}

            <NeonButton
              variant="primary"
              onClick={() => (game && game.status !== "ENDED" ? setConfirmAction("NEW_ROOM") : handleCreateGame())}
              disabled={creating}
              className="!text-xs !py-2.5 font-bold shadow-glow-turquoise"
            >
              <Plus size={14} /> {creating ? "INITIALIZING..." : "NEW ROOM"}
            </NeonButton>
          </div>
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
            <NeonButton
              variant="primary"
              onClick={handleCreateGame}
              disabled={creating}
              className="!px-9 !py-4 font-black shadow-glow-turquoise"
            >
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
                <PlayerTable players={filteredPlayers} onLockPlayer={handleAdminLockPlayer} />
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
        title={
          confirmAction === "END"
            ? "END ACTIVE CHALLENGE?"
            : confirmAction === "RESET"
            ? "RESET ROOM DATA?"
            : "INITIALIZE NEW EXPEDITION ROOM?"
        }
        description={
          confirmAction === "END"
            ? "End the challenge for all active teams. No new themes can be spun. This action cannot be undone."
            : confirmAction === "RESET"
            ? "Reset all authenticated teams and challenge records for this room. This cannot be undone."
            : "Create a new expedition room with a fresh room code. Your current room remains saved in history."
        }
        confirmLabel={
          confirmAction === "END"
            ? "END CHALLENGE"
            : confirmAction === "RESET"
            ? "RESET ROOM"
            : "INITIALIZE NEW ROOM"
        }
        onConfirm={() => {
          if (confirmAction === "NEW_ROOM") {
            handleCreateGame();
          } else {
            handleStatusAction(confirmAction);
          }
        }}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
