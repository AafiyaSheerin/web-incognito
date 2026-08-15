import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Skull } from "lucide-react";

export default function SabotageCard({ sabotage, onRevealed }) {
  const [flipped, setFlipped] = useState(false);

  const reveal = () => {
    if (flipped) return;
    setFlipped(true);
    setTimeout(() => onRevealed?.(), 700);
  };

  return (
    <div className="[perspective:1400px] w-full max-w-sm mx-auto h-72">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d] cursor-pointer"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        onClick={reveal}
        role="button"
        tabIndex={0}
        aria-label="Reveal sabotage card"
        onKeyDown={(e) => e.key === "Enter" && reveal()}
      >
        {/* front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl border border-pink/40 bg-panel/80 backdrop-blur-xl shadow-glow flex flex-col items-center justify-center gap-4 p-6">
          <Lock className="text-pink-soft" size={28} />
          <span className="font-mono text-xs tracking-[0.3em] text-mist/50 uppercase">Classified</span>
          <span className="font-display text-2xl tracking-widest text-mist">???</span>
          <span className="font-display text-sm tracking-widest text-pink-soft uppercase">Sabotage Card</span>
          <span className="mt-2 font-mono text-[11px] tracking-widest text-mist/40 uppercase animate-flicker">
            Reveal To Continue
          </span>
        </div>

        {/* back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border border-magenta/50 bg-gradient-to-br from-panel2 to-panel shadow-glow flex flex-col items-center justify-center gap-4 p-6 text-center">
          <Skull className="text-pink-soft" size={26} />
          <span className="eyebrow">Sabotage {sabotage?.code}</span>
          <h3 className="font-display text-xl text-mist text-glow">{sabotage?.title}</h3>
          <p className="text-sm text-mist/70">{sabotage?.description}</p>
        </div>
      </motion.div>
    </div>
  );
}
