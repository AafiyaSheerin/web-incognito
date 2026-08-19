import * as Icons from "lucide-react";
import { Lock, Sparkles, Compass } from "lucide-react";

export default function ResultCard({ playerName, theme, sabotage, locked }) {
  const ThemeIcon = Icons[theme?.icon] || Icons.Sparkles;

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-2xl border-2 border-turquoise/40 bg-[#071626]/90 p-8 sm:p-10 shadow-[0_16px_50px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl">
      {/* Polynesian Corner Notches */}
      <span className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-sunset-gold pointer-events-none" />
      <span className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-sunset-gold pointer-events-none" />
      <span className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-sunset-gold pointer-events-none" />
      <span className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-sunset-gold pointer-events-none" />

      {/* Tropical Island Watermark */}
      <div className="absolute right-6 top-8 rotate-12 pointer-events-none select-none opacity-15">
        <div className={`border-4 px-4 py-2 font-display text-2xl font-black tracking-widest uppercase ${
          locked ? "border-sunset-gold text-sunset-gold" : "border-turquoise text-turquoise"
        }`}>
          {locked ? "CHALLENGE LOCKED" : "ASSIGNMENT ACTIVE"}
        </div>
      </div>

      {/* Challenge Header */}
      <div className="border-b border-turquoise/25 pb-4 mb-6 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-wide text-glow">
          YOUR CHALLENGE
        </h2>
      </div>

      {/* Parameter Grid */}
      <div className="grid gap-5 sm:grid-cols-3">
        {/* Team Name */}
        <div className="rounded-xl border border-turquoise/20 bg-ocean-abyssal/70 p-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ocean-mist/70">
            TEAM NAME
          </span>
          <p className="mt-1 font-mono text-base font-bold text-white truncate">{playerName}</p>
        </div>

        {/* Assigned Theme */}
        <div className="rounded-xl border border-turquoise/20 bg-ocean-abyssal/70 p-4">
          <div className="flex items-center gap-1.5">
            <ThemeIcon size={14} className="text-turquoise-bright" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ocean-mist/70">
              THEME
            </span>
          </div>
          <p className="mt-1 font-display text-sm font-bold text-white tracking-wider truncate">{theme?.name}</p>
          <p className="mt-1 text-[11px] text-ocean-mist/80 line-clamp-2">{theme?.description}</p>
        </div>

        {/* Sabotage Directive */}
        <div className="rounded-xl border border-coral/40 bg-coral/10 p-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-coral font-bold">
            SABOTAGE
          </span>
          <p className="mt-1 font-display text-sm font-bold text-coral tracking-wider truncate">
            {sabotage?.title}
          </p>
          <p className="mt-1 text-[11px] text-ocean-mist/80 line-clamp-2">{sabotage?.description}</p>
        </div>
      </div>

      {/* Sabotage Full Rule Specification */}
      <div className="mt-6 rounded-xl border border-turquoise/20 bg-ocean-abyssal/80 p-5">
        <div className="mb-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-coral font-bold">
            SABOTAGE RULE SPECIFICATION
          </span>
        </div>
        <p className="font-body text-sm sm:text-base text-ocean-mist leading-relaxed font-medium">
          {sabotage?.description}
        </p>
      </div>

      {/* Lock Confirmation Stamp */}
      {locked && (
        <div className="mt-8 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-xl border-2 border-sunset-gold bg-sunset-gold/15 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.25em] text-sunset-gold shadow-glow-gold">
            <Lock size={15} /> STATUS: CHALLENGE LOCKED
          </div>
        </div>
      )}
    </div>
  );
}

