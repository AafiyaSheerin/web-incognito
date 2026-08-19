import Game from "../models/Game.js";
import Player from "../models/Player.js";
import Theme from "../models/Theme.js";
import Sabotage from "../models/Sabotage.js";
import { generateGameCode } from "../utils/gameCode.js";
import { getIO } from "../sockets/socketHandler.js";

// POST /api/games  (admin)
export async function createGame(req, res) {
  const gameCode = await generateGameCode();
  const game = await Game.create({
    gameCode,
    status: "WAITING",
    createdBy: req.admin.id,
  });
  res.status(201).json({ game });
}

// GET /api/games/:gameCode  (public — used by player join screen to validate a code)
export async function getGameByCode(req, res) {
  const gameCode = req.params.gameCode.toUpperCase();
  const game = await Game.findOne({ gameCode }).lean();

  if (!game) {
    return res.status(404).json({ error: "INVALID_GAME_CODE", message: "INVALID GAME CODE" });
  }
  if (game.status === "ENDED") {
    return res.status(410).json({ error: "GAME_ENDED", message: "THIS GAME SESSION HAS ENDED" });
  }

  // Public-safe subset only — no player list, no results.
  res.json({
    game: {
      gameCode: game.gameCode,
      status: game.status,
    },
  });
}

// POST /api/games/:gameCode/join  (public)
export async function joinGame(req, res) {
  const gameCode = req.params.gameCode.toUpperCase();
  const { playerName } = req.body || {};

  if (!playerName || !playerName.trim()) {
    return res.status(400).json({ error: "MISSING_NAME", message: "Enter your name to join." });
  }

  const game = await Game.findOne({ gameCode });
  if (!game) {
    return res.status(404).json({ error: "INVALID_GAME_CODE", message: "INVALID GAME CODE" });
  }
  if (game.status === "ENDED") {
    return res.status(410).json({ error: "GAME_ENDED", message: "THIS GAME SESSION HAS ENDED" });
  }

  const trimmedName = playerName.trim();

  let player = await Player.findOne({ gameId: game._id, playerName: trimmedName });
  if (!player) {
    player = await Player.create({
      playerName: trimmedName,
      gameId: game._id,
      gameCode: game.gameCode,
    });

    getIO()?.to(`admin:${game._id}`).emit("playerJoined", {
      playerId: player._id,
      playerName: player.playerName,
      joinedAt: player.joinedAt,
    });
  }

  res.status(200).json({
    playerId: player._id,
    playerName: player.playerName,
    gameCode: game.gameCode,
    hasSpun: player.hasSpun,
    resultLocked: player.resultLocked,
    theme: player.theme?.name ? player.theme : null,
    sabotage: player.sabotage?.title ? player.sabotage : null,
  });
}

// POST /api/games/:gameCode/spin  (public, but scoped to a single playerId)
// This is the security-critical endpoint: theme + sabotage are selected here,
// server-side, using a DB-backed random draw. The client never sends a result.
export async function spin(req, res) {
  const gameCode = req.params.gameCode.toUpperCase();
  const { playerId } = req.body || {};

  if (!playerId) {
    return res.status(400).json({ error: "MISSING_PLAYER", message: "Missing player reference." });
  }

  const game = await Game.findOne({ gameCode });
  if (!game) {
    return res.status(404).json({ error: "INVALID_GAME_CODE", message: "INVALID GAME CODE" });
  }
  if (game.status === "ENDED") {
    return res.status(410).json({ error: "GAME_ENDED", message: "THIS GAME SESSION HAS ENDED" });
  }

  const player = await Player.findOne({ _id: playerId, gameId: game._id });
  if (!player) {
    return res.status(404).json({ error: "PLAYER_NOT_FOUND", message: "Player not found for this game." });
  }
  if (player.hasSpun) {
    return res.status(409).json({ error: "ALREADY_SPUN", message: "YOU HAVE ALREADY SPUN" });
  }

  getIO()?.to(`admin:${game._id}`).emit("playerSpinning", {
    playerId: player._id,
    playerName: player.playerName,
  });

  const [themeCount, sabotageCount] = await Promise.all([
    Theme.countDocuments({ active: true }),
    Sabotage.countDocuments({ active: true }),
  ]);

  const [theme] = await Theme.aggregate([{ $match: { active: true } }, { $sample: { size: 1 } }]);

  if (!theme) {
    return res.status(500).json({
      error: "NO_POOL",
      message: "No active themes configured. Run the seed script.",
    });
  }

  // Find the paired sabotage matching the theme's code (or fallback if missing)
  let sabotage = await Sabotage.findOne({ code: theme.code, active: true });
  if (!sabotage) {
    const [randomSabotage] = await Sabotage.aggregate([{ $match: { active: true } }, { $sample: { size: 1 } }]);
    sabotage = randomSabotage;
  }

  if (!sabotage) {
    return res.status(500).json({
      error: "NO_POOL",
      message: "No active sabotages configured. Run the seed script.",
    });
  }

  player.theme = { code: theme.code, name: theme.name, description: theme.description, icon: theme.icon };
  player.sabotage = { code: sabotage.code, title: sabotage.title, description: sabotage.description };
  player.hasSpun = true;
  player.spunAt = new Date();
  await player.save();

  if (game.status === "WAITING") {
    game.status = "ACTIVE";
    await game.save();
  }

  getIO()?.to(`admin:${game._id}`).emit("playerResult", {
    playerId: player._id,
    playerName: player.playerName,
    theme: player.theme,
    sabotage: player.sabotage,
  });

  res.json({
    theme: player.theme,
    sabotage: player.sabotage,
    themePoolSize: themeCount,
    sabotagePoolSize: sabotageCount,
  });
}

// POST /api/games/:gameCode/players/:playerId/lock  (public, scoped)
export async function lockResult(req, res) {
  const gameCode = req.params.gameCode.toUpperCase();
  const { playerId } = req.params;

  const game = await Game.findOne({ gameCode });
  if (!game) {
    return res.status(404).json({ error: "INVALID_GAME_CODE", message: "INVALID GAME CODE" });
  }

  const player = await Player.findOne({ _id: playerId, gameId: game._id });
  if (!player) {
    return res.status(404).json({ error: "PLAYER_NOT_FOUND", message: "Player not found." });
  }
  if (!player.hasSpun) {
    return res.status(400).json({ error: "NOT_SPUN", message: "Spin the wheel before locking." });
  }
  if (player.resultLocked) {
    return res.json({ resultLocked: true }); // idempotent
  }

  player.resultLocked = true;
  player.completedAt = new Date();
  await player.save();

  getIO()?.to(`admin:${game._id}`).emit("playerLocked", {
    playerId: player._id,
    playerName: player.playerName,
  });

  res.json({ resultLocked: true, completedAt: player.completedAt });
}

// POST /api/games/:gameId/players/:playerId/lock (admin)
export async function adminLockPlayer(req, res) {
  const { gameId, playerId } = req.params;
  const game = await Game.findById(gameId);
  if (!game) return res.status(404).json({ error: "NOT_FOUND", message: "Game not found." });

  const player = await Player.findOne({ _id: playerId, gameId: game._id });
  if (!player) return res.status(404).json({ error: "NOT_FOUND", message: "Player not found." });

  player.resultLocked = true;
  player.completedAt = player.completedAt || new Date();
  await player.save();

  getIO()?.to(`admin:${game._id}`).emit("playerLocked", {
    playerId: player._id,
    playerName: player.playerName,
  });

  res.json({ player });
}

// GET /api/games/:gameId/players  (admin)
export async function listPlayers(req, res) {
  const players = await Player.find({ gameId: req.params.gameId }).sort({ joinedAt: -1 }).lean();
  res.json({ players });
}

// GET /api/games/:gameId/results  (admin) — same data, framed as "final results"
export async function getResults(req, res) {
  const players = await Player.find({ gameId: req.params.gameId, hasSpun: true }).sort({ completedAt: -1 }).lean();
  res.json({ results: players });
}

// PATCH /api/games/:gameId/status  (admin) — START_GAME / END_GAME / RESET_GAME
export async function updateStatus(req, res) {
  const { action } = req.body || {}; // "START" | "END" | "RESET"
  const game = await Game.findById(req.params.gameId);
  if (!game) return res.status(404).json({ error: "NOT_FOUND", message: "Game not found." });

  if (action === "START") {
    game.status = "ACTIVE";
    game.startedAt = game.startedAt || new Date();
    await game.save();
    getIO()?.to(`admin:${game._id}`).emit("gameStarted", { gameId: game._id });
  } else if (action === "END") {
    game.status = "ENDED";
    game.endedAt = new Date();
    await game.save();
    getIO()?.to(`admin:${game._id}`).emit("gameEnded", { gameId: game._id });
  } else if (action === "RESET") {
    game.status = "WAITING";
    game.startedAt = null;
    game.endedAt = null;
    await game.save();
    await Player.deleteMany({ gameId: game._id });
  } else {
    return res.status(400).json({ error: "INVALID_ACTION", message: "action must be START, END, or RESET." });
  }

  res.json({ game });
}

// GET /api/games/:gameId/export  (admin) — CSV
export async function exportResults(req, res) {
  const players = await Player.find({ gameId: req.params.gameId }).sort({ joinedAt: 1 }).lean();

  const header = ["Player", "Game Code", "Theme", "Sabotage", "Has Spun", "Locked", "Joined At", "Completed At"];
  const rows = players.map((p) => [
    p.playerName,
    p.gameCode,
    p.theme?.name || "",
    p.sabotage?.title || "",
    p.hasSpun ? "Yes" : "No",
    p.resultLocked ? "Yes" : "No",
    p.joinedAt?.toISOString() || "",
    p.completedAt?.toISOString() || "",
  ]);

  const escape = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [header, ...rows].map((row) => row.map(escape).join(",")).join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="web-incognito-results-${req.params.gameId}.csv"`);
  res.send(csv);
}

// GET /api/admin/games  (admin) — list all sessions for the logged-in admin
export async function listMyGames(req, res) {
  const games = await Game.find({ createdBy: req.admin.id }).sort({ createdAt: -1 }).lean();
  res.json({ games });
}
