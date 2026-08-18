import StatusBadge from "./StatusBadge.jsx";

function formatTime(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function PlayerTable({ players }) {
  if (!players || players.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-ocean-mist/50">
          [ NO TEAMS DETECTED IN ROOM — AWAITING TEAM LOGIN ]
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-turquoise/20 font-mono text-[11px] uppercase tracking-wider text-ocean-mist/70">
            <th className="py-3 pr-4">TEAM NAME</th>
            <th className="py-3 pr-4">ROOM CODE</th>
            <th className="py-3 pr-4">ASSIGNED THEME</th>
            <th className="py-3 pr-4">SABOTAGE</th>
            <th className="py-3 pr-4">SPIN STATUS</th>
            <th className="py-3 pr-4">CHALLENGE</th>
            <th className="py-3 pr-4">TIMESTAMP</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p._id} className="border-b border-turquoise/15 hover:bg-turquoise/[0.04] transition-colors">
              <td className="py-3 pr-4 font-mono font-bold text-white">{p.playerName}</td>
              <td className="py-3 pr-4 font-mono text-xs text-ocean-mist/70">{p.gameCode}</td>
              <td className="py-3 pr-4 text-ocean-mist font-semibold">{p.theme?.name || "—"}</td>
              <td className="py-3 pr-4 text-coral-bright font-mono text-xs">{p.sabotage?.title || "—"}</td>
              <td className="py-3 pr-4"><StatusBadge status={p.hasSpun ? "Spun" : "Pending"} /></td>
              <td className="py-3 pr-4"><StatusBadge status={p.resultLocked ? "Locked" : "Pending"} /></td>
              <td className="py-3 pr-4 font-mono text-xs text-ocean-mist/70">{formatTime(p.completedAt || p.spunAt || p.joinedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

