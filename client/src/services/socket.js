import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, { autoConnect: false, transports: ["websocket"] });
  }
  return socket;
}

// Called once the admin dashboard knows which game it's monitoring.
export function subscribeAdminToGame(token, gameId) {
  const s = getSocket();
  if (!s.connected) s.connect();
  s.emit("admin:subscribe", { token, gameId });
}

export function unsubscribeAdminFromGame(gameId) {
  const s = getSocket();
  s.emit("admin:unsubscribe", { gameId });
}
