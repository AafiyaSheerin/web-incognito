import { useState } from "react";
import { Copy, Check, Compass } from "lucide-react";
import GlassCard from "./GlassCard.jsx";

export default function GameCodeCard({ code }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };

  return (
    <GlassCard glow glowColor="turquoise" className="flex flex-col items-center gap-4 px-10 py-8 text-center border-turquoise/40">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-turquoise-bright font-bold">
        <Compass size={15} className="text-sunset-gold animate-spin" style={{ animationDuration: "16s" }} />
        <span>ROOM CODE</span>
      </div>
      <div className="rounded-xl border border-turquoise/40 bg-ocean-abyssal/90 px-7 py-3.5 shadow-[0_0_24px_rgba(6,182,212,0.25)]">
        <span className="font-mono text-3xl sm:text-4xl font-black tracking-[0.25em] text-white text-glow-turquoise">
          {code}
        </span>
      </div>
      <button
        onClick={copy}
        className="flex items-center gap-2 rounded-lg border border-turquoise/30 px-5 py-2 font-mono text-xs uppercase tracking-widest text-ocean-mist hover:border-turquoise hover:bg-turquoise/15 hover:text-turquoise-bright transition-all"
      >
        {copied ? <Check size={14} className="text-palm-bright" /> : <Copy size={14} />}
        {copied ? "COPIED TO CLIPBOARD" : "COPY ROOM CODE"}
      </button>
    </GlassCard>
  );
}

