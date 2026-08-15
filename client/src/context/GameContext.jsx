import { createContext, useContext, useEffect, useState } from "react";

const GameContext = createContext(null);

const ADMIN_KEY = "wi_admin_session";
const PLAYER_KEY = "wi_player_session";

export function GameProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const raw = localStorage.getItem(ADMIN_KEY);
    return raw ? JSON.parse(raw) : null; // { token, username }
  });

  const [player, setPlayer] = useState(() => {
    const raw = sessionStorage.getItem(PLAYER_KEY);
    return raw ? JSON.parse(raw) : null; // { playerId, playerName, gameCode, hasSpun, resultLocked, theme, sabotage }
  });

  useEffect(() => {
    if (admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
    else localStorage.removeItem(ADMIN_KEY);
  }, [admin]);

  useEffect(() => {
    if (player) sessionStorage.setItem(PLAYER_KEY, JSON.stringify(player));
    else sessionStorage.removeItem(PLAYER_KEY);
  }, [player]);

  const updatePlayer = (patch) => setPlayer((prev) => ({ ...prev, ...patch }));
  const logoutAdmin = () => setAdmin(null);
  const leaveGame = () => setPlayer(null);

  return (
    <GameContext.Provider
      value={{ admin, setAdmin, logoutAdmin, player, setPlayer, updatePlayer, leaveGame }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
