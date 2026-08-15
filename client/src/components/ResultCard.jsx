import * as Icons from "lucide-react";
import GlassCard from "./GlassCard.jsx";

export default function ResultCard({ playerName, theme, sabotage, locked }) {
  const ThemeIcon = Icons[theme?.icon] || Icons.Sparkles;

  return (
    <GlassCard glow className="w-full max-w-xl mx-auto p-8">
      <p className="eyebrow text-center mb-2">Your Web Incognito Challenge</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-3 text-center">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">Player</span>
          <p className="mt-1 font-display text-sm text-mist">{playerName}</p>
        </div>
        <div className="border-t sm:border-t-0 sm:border-l sm:border-r border-line pt-4 sm:pt-0 sm:px-4">
          <ThemeIcon className="mx-auto mb-2 text-pink-soft" size={20} />
          <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">Theme</span>
          <p className="mt-1 font-display text-sm text-mist">{theme?.name}</p>
        </div>
        <div className="border-t sm:border-t-0 pt-4 sm:pt-0">
          <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">Sabotage</span>
          <p className="mt-1 font-display text-sm text-pink-soft">{sabotage?.title}</p>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-mist/60">{sabotage?.description}</p>

      {locked && (
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-emerald-300">
            <Icons.Lock size={13} /> Challenge Locked
          </span>
        </div>
      )}
    </GlassCard>
  );
}
