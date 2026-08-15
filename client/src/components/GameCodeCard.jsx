import { useState } from "react";
import { Copy, Check } from "lucide-react";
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
    <GlassCard glow className="flex flex-col items-center gap-4 px-10 py-8">
      <span className="eyebrow">Game Code</span>
      <span className="font-display text-4xl sm:text-5xl tracking-[0.15em] text-glow text-mist">{code}</span>
      <button
        onClick={copy}
        className="flex items-center gap-2 rounded-full border border-pink/40 px-5 py-2 font-mono text-xs uppercase tracking-widest text-pink-soft hover:bg-pink/10 transition-colors"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copied" : "Copy Game Code"}
      </button>
    </GlassCard>
  );
}
