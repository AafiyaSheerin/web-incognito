import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClickSparkle() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      // Don't spawn on canvas dragging (handled specifically by scratch card)
      if (e.target && e.target.tagName === "CANVAS") return;

      const x = e.clientX;
      const y = e.clientY;
      const id = Date.now() + Math.random();

      // Bioluminescent ocean sparks & glowing water droplets
      const particles = Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * 360 + (Math.random() * 20 - 10);
        const dist = 24 + Math.random() * 45;
        const pX = Math.cos((angle * Math.PI) / 180) * dist;
        const pY = Math.sin((angle * Math.PI) / 180) * dist;
        const size = 2.5 + Math.random() * 4;

        const colors = [
          "#00F5D4", // Bioluminescent Turquoise
          "#22D3EE", // Bright Cyan
          "#FF5E7E", // Coral Hibiscus
          "#FF7A00", // Sunset Tangerine
          "#FBBF24", // Sun Gold
          "#38BDF8", // Lagoon Blue
          "#FFFFFF", // Starlight Pearl
        ];

        return {
          id: i,
          x: pX,
          y: pY,
          size,
          color: colors[i % colors.length],
          scale: 0.8 + Math.random() * 0.4,
        };
      });

      setBursts((prev) => [...prev.slice(-6), { id, x, y, particles }]);
    };

    window.addEventListener("pointerdown", handleClick);
    return () => window.removeEventListener("pointerdown", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div key={burst.id} className="absolute" style={{ left: burst.x, top: burst.y }}>
            {/* Water Ripple Ring */}
            <motion.div
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-turquoise-glow/70 shadow-[0_0_14px_rgba(6,182,212,0.8)]"
              initial={{ width: 0, height: 0, opacity: 0.9 }}
              animate={{ width: 56, height: 56, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />

            {/* Glowing Bioluminescent Spark Droplets */}
            {burst.particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 10px ${p.color}, 0 0 4px #FFFFFF`,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: 0,
                  scale: p.scale,
                }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

