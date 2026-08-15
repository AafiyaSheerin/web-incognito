import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard.jsx";

function useCountUp(target, duration = 800) {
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

export default function StatsCard({ label, value, icon: Icon, accent = "text-pink-soft" }) {
  const count = useCountUp(value);

  return (
    <motion.div whileHover={{ y: -3 }}>
      <GlassCard className="p-5 flex items-center gap-4">
        {Icon && (
          <div className={`shrink-0 rounded-xl border border-line p-3 ${accent}`}>
            <Icon size={20} />
          </div>
        )}
        <div>
          <p className="font-display text-2xl text-mist">{count}</p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-mist/50">{label}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
