import { motion } from "framer-motion";

const VARIANTS = {
  primary: "bg-gradient-to-r from-turquoise via-ocean to-gold text-[#04151F] font-bold border-transparent shadow-[0_0_24px_rgba(0,210,184,0.5)] hover:shadow-[0_0_36px_rgba(0,210,184,0.7)]",
  outline: "bg-transparent text-mist border-turquoise/50 hover:border-turquoise hover:bg-turquoise/10",
  ghost: "bg-transparent text-mist/70 border-transparent hover:text-mist",
  danger: "bg-transparent text-rose-400 border-rose-500/50 hover:bg-rose-500/10",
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
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3
        font-display text-sm tracking-widest uppercase transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
        ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

