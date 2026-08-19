import { Router } from "express";
import { requireAdmin } from "../middleware/authMiddleware.js";
import { joinLimiter, spinLimiter } from "../middleware/rateLimiters.js";
import {
  createGame,
  getGameByCode,
  joinGame,
  spin,
  lockResult,
  listPlayers,
  getResults,
  updateStatus,
  exportResults,
  listMyGames,
  adminLockPlayer,
} from "../controllers/gameController.js";

const router = Router();

// --- Admin (JWT required) ---
router.post("/games", requireAdmin, createGame);
router.get("/admin/games", requireAdmin, listMyGames);
router.post("/admin/games/:gameId/players/:playerId/lock", requireAdmin, adminLockPlayer);
router.get("/games/:gameId/players", requireAdmin, listPlayers);
router.get("/games/:gameId/results", requireAdmin, getResults);
router.patch("/games/:gameId/status", requireAdmin, updateStatus);
router.get("/games/:gameId/export", requireAdmin, exportResults);

// --- Public (players) ---
router.get("/games/:gameCode", getGameByCode);
router.post("/games/:gameCode/join", joinLimiter, joinGame);
router.post("/games/:gameCode/spin", spinLimiter, spin);
router.post("/games/:gameCode/players/:playerId/lock", lockResult);

export default router;
