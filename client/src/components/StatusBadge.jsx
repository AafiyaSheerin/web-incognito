const STYLES = {
  WAITING: "text-sunset-gold border-sunset-gold/40 bg-sunset-gold/10",
  ACTIVE: "text-turquoise-bright border-turquoise/40 bg-turquoise/10",
  COMPLETED: "text-palm-bright border-palm/40 bg-palm/15 shadow-glow-palm",
  ENDED: "text-ocean-mist/50 border-turquoise/20 bg-white/5",
  Spun: "text-turquoise-bright border-turquoise/40 bg-turquoise/10",
  Locked: "text-sunset-gold border-sunset-gold/40 bg-sunset-gold/15 shadow-glow-gold",
  Pending: "text-ocean-mist/50 border-turquoise/20 bg-white/5",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.Pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider ${style}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {status}
    </span>
  );
}

