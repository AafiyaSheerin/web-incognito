const STYLES = {
  WAITING: "text-amber-300 border-amber-400/40 bg-amber-400/10",
  ACTIVE: "text-pink-soft border-pink/40 bg-pink/10",
  COMPLETED: "text-emerald-300 border-emerald-400/40 bg-emerald-400/10",
  ENDED: "text-mist/50 border-line bg-white/5",
  Spun: "text-violet border-violet/40 bg-violet/10",
  Locked: "text-emerald-300 border-emerald-400/40 bg-emerald-400/10",
  Pending: "text-mist/50 border-line bg-white/5",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.Pending;
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${style}`}>
      {status}
    </span>
  );
}
