import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClickSparkle() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const id = Date.now() + Math.random();

      // Spawn 14 particles per click (Te Fiti turquoise, golden sun, bioluminescent ocean aqua, coral)
      const particles = Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * 360 + (Math.random() * 20 - 10);
        const dist = 35 + Math.random() * 65;
        const pX = Math.cos((angle * Math.PI) / 180) * dist;
        const pY = Math.sin((angle * Math.PI) / 180) * dist;
        const size = 6 + Math.random() * 10;

        const colors = [
          "#00D2B8", // Te Fiti Turquoise
          "#00F5D4", // Bright Aqua
          "#FFB703", // Maui Gold
          "#FF70A6", // Coral Pink
          "#5EEAD4", // Soft Mint
          "#0096C7", // Motunui Blue
        ];

        return {
          id: i,
          x: pX,
          y: pY,
          size,
          color: colors[i % colors.length],
          rotation: Math.random() * 360,
          scale: 0.8 + Math.random() * 0.6,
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
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-turquoise/60 shadow-[0_0_15px_rgba(0,210,184,0.8)]"
              initial={{ width: 0, height: 0, opacity: 0.9 }}
              animate={{ width: 90, height: 90, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            />

            {/* Sparkle Particles */}
            {burst.particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 10px ${p.color}`,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: 0,
                  scale: p.scale,
                  rotate: p.rotation,
                }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
