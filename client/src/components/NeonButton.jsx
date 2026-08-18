import { motion } from "framer-motion";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-turquoise-deep via-turquoise to-turquoise-bright text-ocean-abyssal font-black border-turquoise-glow/70 shadow-glow-turquoise hover:shadow-[0_0_36px_rgba(6,182,212,0.85)]",
  turquoise:
    "bg-gradient-to-r from-turquoise-deep via-turquoise to-turquoise-bright text-ocean-abyssal font-black border-turquoise-glow/70 shadow-glow-turquoise hover:shadow-[0_0_36px_rgba(6,182,212,0.85)]",
  sunset:
    "bg-gradient-to-r from-sunset-orange via-sunset to-sunset-gold text-white font-black border-sunset-sun/70 shadow-glow-sunset hover:shadow-[0_0_36px_rgba(255,122,0,0.85)]",
  coral:
    "bg-gradient-to-r from-coral-deep via-coral to-coral-bright text-white font-black border-coral/70 shadow-glow-coral hover:shadow-[0_0_36px_rgba(255,94,126,0.85)]",
  emerald:
    "bg-gradient-to-r from-palm-deep via-palm to-palm-bright text-ocean-abyssal font-black border-palm/60 shadow-glow-palm hover:shadow-[0_0_36px_rgba(16,185,129,0.85)]",
  amber:
    "bg-gradient-to-r from-sunset via-sunset-gold to-sunset-sun text-ocean-abyssal font-black border-sunset-sun/60 shadow-glow-gold hover:shadow-[0_0_36px_rgba(245,158,11,0.85)]",
  outline:
    "bg-ocean-midnight/80 text-ocean-mist border-turquoise/40 hover:border-turquoise-glow hover:text-white hover:bg-turquoise/15 shadow-[0_4px_16px_rgba(0,0,0,0.6)]",
  ghost:
    "bg-transparent text-ocean-mist/70 border-transparent hover:text-white hover:bg-white/10",
  danger:
    "bg-coral/20 text-coral-bright border-coral/50 hover:bg-coral hover:text-white shadow-glow-coral",
};

export default function NeonButton({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  ...rest
}) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.025, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.97, y: 2 }}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center gap-2.5 rounded-xl border px-6 py-3
        font-display text-xs sm:text-sm tracking-[0.2em] uppercase transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0
        ${VARIANTS[variant] || VARIANTS.primary} ${className}`}
      {...rest}
    >
      {/* Polynesian Carved Corner Accents */}
      <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/50 pointer-events-none" />
      <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/50 pointer-events-none" />
      {children}
    </motion.button>
  );
}


