import StatusBadge from "./StatusBadge.jsx";

function formatTime(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function PlayerTable({ players }) {
  if (!players || players.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-mist/40">No players yet — share the game code.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-mist/40">
            <th className="py-3 pr-4">Player</th>
            <th className="py-3 pr-4">Game Code</th>
            <th className="py-3 pr-4">Theme</th>
            <th className="py-3 pr-4">Sabotage</th>
            <th className="py-3 pr-4">Spin Status</th>
            <th className="py-3 pr-4">Result Status</th>
            <th className="py-3 pr-4">Time</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p._id} className="border-b border-line/60 hover:bg-white/[0.02] transition-colors">
              <td className="py-3 pr-4 font-medium text-mist">{p.playerName}</td>
              <td className="py-3 pr-4 font-mono text-xs text-mist/50">{p.gameCode}</td>
              <td className="py-3 pr-4 text-mist/80">{p.theme?.name || "—"}</td>
              <td className="py-3 pr-4 text-pink-soft/90">{p.sabotage?.title || "—"}</td>
              <td className="py-3 pr-4"><StatusBadge status={p.hasSpun ? "Spun" : "Pending"} /></td>
              <td className="py-3 pr-4"><StatusBadge status={p.resultLocked ? "Locked" : "Pending"} /></td>
              <td className="py-3 pr-4 font-mono text-xs text-mist/40">{formatTime(p.completedAt || p.spunAt || p.joinedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
