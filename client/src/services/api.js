const rawBase = import.meta.env.VITE_API_URL || "";
const BASE_URL = rawBase
  ? (rawBase.endsWith("/api") ? rawBase.replace(/\/+$/, "") : `${rawBase.replace(/\/+$/, "")}/api`)
  : "/api";

async function request(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // non-JSON response (e.g. CSV export) — handled by caller
  }

  if (!res.ok) {
    const message = data?.message || "SERVER ERROR";
    const error = new Error(message);
    error.code = data?.error || "UNKNOWN";
    error.status = res.status;
    throw error;
  }

  return data;
}

export const api = {
  // Admin
  adminLogin: (username, password) => request("/auth/login", { method: "POST", body: { username, password } }),
  createGame: (token) => request("/games", { method: "POST", token }),
  listMyGames: (token) => request("/admin/games", { token }),
  listPlayers: (gameId, token) => request(`/games/${gameId}/players`, { token }),
  adminLockPlayer: (gameId, playerId, token) =>
    request(`/admin/games/${gameId}/players/${playerId}/lock`, { method: "POST", token }),
  getResults: (gameId, token) => request(`/games/${gameId}/results`, { token }),
  updateGameStatus: (gameId, action, token) =>
    request(`/games/${gameId}/status`, { method: "PATCH", body: { action }, token }),

  // CSV export needs an auth header, so it can't be a plain <a href>.
  // Fetch as a blob and trigger the browser download manually.
  async exportResults(gameId, gameCode, token) {
    const res = await fetch(`${BASE_URL}/games/${gameId}/export`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Export failed");
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `web-incognito-${gameCode}-results.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  },

  // Player
  getGameByCode: (gameCode) => request(`/games/${gameCode}`),
  joinGame: (gameCode, playerName) => request(`/games/${gameCode}/join`, { method: "POST", body: { playerName } }),
  spin: (gameCode, playerId) => request(`/games/${gameCode}/spin`, { method: "POST", body: { playerId } }),
  lockResult: (gameCode, playerId) => request(`/games/${gameCode}/players/${playerId}/lock`, { method: "POST" }),
};
