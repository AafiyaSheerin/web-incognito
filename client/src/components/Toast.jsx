import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const VARIANTS = {
  success: { icon: CheckCircle2, ring: "border-pink/60", iconColor: "text-pink-soft" },
  error: { icon: XCircle, ring: "border-red-500/60", iconColor: "text-red-400" },
  info: { icon: Info, ring: "border-violet/60", iconColor: "text-violet" },
};

export default function Toast({ message, variant = "info", onClose }) {
  const v = VARIANTS[variant] || VARIANTS.info;
  const Icon = v.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40 }}
      className={`flex items-start gap-3 rounded-lg border ${v.ring} bg-panel/95 backdrop-blur-md px-4 py-3 shadow-glow-sm`}
      role="status"
    >
      <Icon size={18} className={`mt-0.5 shrink-0 ${v.iconColor}`} />
      <p className="font-body text-sm text-mist/90 flex-1">{message}</p>
      <button onClick={onClose} aria-label="Dismiss notification" className="text-mist/40 hover:text-mist">
        <X size={16} />
      </button>
    </motion.div>
  );
}
