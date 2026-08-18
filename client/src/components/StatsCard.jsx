import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard.jsx";

function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export default function StatsCard({ label, value, icon: Icon, accent = "text-turquoise-bright", glowColor = "turquoise" }) {
  const count = useCountUp(value);

  return (
    <motion.div whileHover={{ y: -3 }}>
      <GlassCard glow glowColor={glowColor} className="p-5 flex items-center gap-4 border-turquoise/30">
        {Icon && (
          <div className={`shrink-0 rounded-xl border border-turquoise/30 bg-ocean-abyssal/80 p-3 ${accent}`}>
            <Icon size={22} />
          </div>
        )}
        <div>
          <p className="font-display text-2xl sm:text-3xl font-black text-white">{count}</p>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-ocean-mist/70 font-bold">{label}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

