import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import PlayerJoin from "./pages/PlayerJoin.jsx";
import PlayerGame from "./pages/PlayerGame.jsx";
import PlayerResult from "./pages/PlayerResult.jsx";
import ClickSparkle from "./components/ClickSparkle.jsx";
import { useGame } from "./context/GameContext.jsx";

function RequireAdmin({ children }) {
  const { admin } = useGame();
  return admin ? children : <Navigate to="/admin/login" replace />;
}

function RequirePlayer({ children }) {
  const { player } = useGame();
  return player ? children : <Navigate to="/player" replace />;
}

export default function App() {
  return (
    <>
      <ClickSparkle />
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <RequireAdmin>
              <AdminDashboard />
            </RequireAdmin>
          }
        />

        <Route path="/player" element={<PlayerJoin />} />
        <Route
          path="/player/game"
          element={
            <RequirePlayer>
              <PlayerGame />
            </RequirePlayer>
          }
        />
        <Route
          path="/player/result"
          element={
            <RequirePlayer>
              <PlayerResult />
            </RequirePlayer>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

