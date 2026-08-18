import { motion } from "framer-motion";

export default function TeFitiSymbol({ size = 48, className = "", spinSpeed = 12 }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Outer Rotating Energy Ray Halo */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: spinSpeed * 1.5, ease: "linear" }}
        className="absolute inset-[-8px] rounded-full border border-emerald-400/30 border-t-turquoise-glow border-b-emerald-400/80 pointer-events-none"
        style={{
          boxShadow: "0 0 20px rgba(0, 245, 212, 0.3), inset 0 0 15px rgba(16, 185, 129, 0.2)",
        }}
      />

      {/* Orbiting Sacred Light Pearl moving around */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: spinSpeed * 0.6, ease: "linear" }}
        className="absolute inset-[-10px] pointer-events-none"
      >
        <span
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#00F5D4,0_0_20px_#10B981]"
        />
      </motion.div>

      {/* 360° Rotating Heart of Te Fiti Sacred Stone & Spiral */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_20px_rgba(0,245,212,0.9)]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: spinSpeed, ease: "linear" }}
      >
        <defs>
          {/* Bioluminescent Jade Gradient */}
          <radialGradient id="tefitiGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F5D4" stopOpacity="1" />
            <stop offset="45%" stopColor="#10B981" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#047857" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#064E3B" stopOpacity="0.6" />
          </radialGradient>

          {/* Inner Luminescent Core */}
          <radialGradient id="heartCore" cx="44%" cy="42%" r="45%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#A7F3D0" />
            <stop offset="65%" stopColor="#00F5D4" />
            <stop offset="100%" stopColor="#059669" />
          </radialGradient>

          {/* Glow Filter */}
          <filter id="emeraldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Circular Sacred Stone Contour */}
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="url(#tefitiGlow)"
          stroke="#A7F3D0"
          strokeWidth="3"
          className="opacity-95"
        />

        {/* Decorative Polynesian Wave Ridge Carvings */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="#047857"
          strokeWidth="3"
          strokeDasharray="6 4"
          opacity="0.75"
        />

        {/* Sacred Te Fiti Spiral Heart (Continuous Koru Spiral) */}
        <path
          d="M50 18 
             C68 18, 80 30, 78 48 
             C76 66, 62 76, 48 74 
             C34 72, 28 58, 32 46 
             C36 34, 48 32, 56 38 
             C62 44, 60 54, 52 56 
             C46 58, 42 52, 46 46"
          fill="none"
          stroke="url(#heartCore)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#emeraldGlow)"
        />

        {/* Central Heart Core Eye */}
        <circle
          cx="48"
          cy="48"
          r="4"
          fill="#FFFFFF"
          filter="url(#emeraldGlow)"
        />
      </motion.svg>
    </div>
  );
}
