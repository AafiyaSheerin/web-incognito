import { motion } from "framer-motion";

export default function ThemeChart({ data, title = "Theme Distribution" }) {
  const entries = Object.entries(data || {}).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));

  if (entries.length === 0) {
    return <p className="text-sm text-mist/40 font-mono">No spins yet.</p>;
  }

  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <div className="space-y-3">
        {entries.map(([label, value]) => (
          <div key={label}>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-mist/70">{label}</span>
              <span className="font-mono text-xs text-pink-soft">{value}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pink to-magenta"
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
