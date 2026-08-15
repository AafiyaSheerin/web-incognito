import { Server } from "socket.io";
import jwt from "jsonwebtoken";

let ioInstance = null;

export function getIO() {
  return ioInstance;
}

// Events emitted to the room "admin:<gameId>":
//   playerJoined   { playerId, playerName, joinedAt }
//   playerSpinning { playerId, playerName }
//   playerResult   { playerId, playerName, theme, sabotage }
//   playerLocked   { playerId, playerName }
//   gameStarted    { gameId }
//   gameEnded      { gameId }
export function initSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "*",
      methods: ["GET", "POST"],
    },
  });

  ioInstance.on("connection", (socket) => {
    // Admin dashboard calls this after connecting, with its JWT, to subscribe
    // to real-time events for one specific game session.
    socket.on("admin:subscribe", ({ token, gameId }) => {
      try {
        jwt.verify(token, process.env.JWT_SECRET);
      } catch {
        socket.emit("errorEvent", { error: "INVALID_TOKEN", message: "Socket auth failed." });
        return;
      }
      if (!gameId) return;
      socket.join(`admin:${gameId}`);
      socket.emit("admin:subscribed", { gameId });
    });

    socket.on("admin:unsubscribe", ({ gameId }) => {
      if (gameId) socket.leave(`admin:${gameId}`);
    });

    socket.on("disconnect", () => {
      // no-op: rooms are cleaned up automatically by Socket.IO
    });
  });

  return ioInstance;
}
