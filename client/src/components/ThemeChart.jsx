import { motion } from "framer-motion";

export default function ThemeChart({ data, title = "THEME DISTRIBUTION" }) {
  const entries = Object.entries(data || {}).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));

  if (entries.length === 0) {
    return <p className="text-sm text-ocean-mist/50 font-mono">NO CHALLENGE ASSIGNMENTS LOGGED YET.</p>;
  }

  return (
    <div>
      <p className="eyebrow mb-4 text-turquoise-bright font-bold">{title}</p>
      <div className="space-y-3">
        {entries.map(([label, value]) => (
          <div key={label}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-ocean-mist font-medium">{label}</span>
              <span className="font-mono text-xs text-sunset-gold font-bold">{value} TEAMS</span>
            </div>
            <div className="h-2 w-full rounded-full bg-ocean-abyssal border border-turquoise/20 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-turquoise-deep via-turquoise to-sunset"
                initial={{ width: 0 }}
                animate={{ width: `${(value / max) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

