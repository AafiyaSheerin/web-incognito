import { motion } from "framer-motion";
import { CheckCircle2, AlertOctagon, Info, X } from "lucide-react";

const VARIANTS = {
  success: { icon: CheckCircle2, ring: "border-turquoise/60 bg-turquoise/15 shadow-glow-turquoise", iconColor: "text-turquoise-bright" },
  error: { icon: AlertOctagon, ring: "border-coral/60 bg-coral/15 shadow-glow-coral", iconColor: "text-coral-bright" },
  info: { icon: Info, ring: "border-sunset-gold/60 bg-sunset-gold/15 shadow-glow-gold", iconColor: "text-sunset-gold" },
};

export default function Toast({ message, variant = "info", onClose }) {
  const v = VARIANTS[variant] || VARIANTS.info;
  const Icon = v.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40 }}
      className={`flex items-start gap-3 rounded-xl border ${v.ring} bg-ocean-abyssal/95 backdrop-blur-md px-4 py-3`}
      role="status"
    >
      <Icon size={18} className={`mt-0.5 shrink-0 ${v.iconColor}`} />
      <p className="font-mono text-xs sm:text-sm text-ocean-mist flex-1 leading-relaxed">{message}</p>
      <button onClick={onClose} aria-label="Dismiss notification" className="text-ocean-mist/60 hover:text-white transition-colors">
        <X size={15} />
      </button>
    </motion.div>
  );
}

