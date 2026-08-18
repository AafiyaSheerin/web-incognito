import { AnimatePresence, motion } from "framer-motion";
import GlassCard from "./GlassCard.jsx";
import NeonButton from "./NeonButton.jsx";
import { AlertTriangle, ShieldAlert } from "lucide-react";

export default function ConfirmDialog({ open, title, description, confirmLabel = "CONFIRM", onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ocean-abyssal/85 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <GlassCard glow glowColor="coral" className="p-7 border-coral/50">
              <div className="flex items-center gap-3 mb-4 text-coral-rose">
                <ShieldAlert size={24} />
                <h3 className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-white">
                  {title}
                </h3>
              </div>
              <p className="font-body text-sm text-ocean-mist/85 mb-6 leading-relaxed">
                {description}
              </p>
              <div className="flex justify-end gap-3 font-mono">
                <NeonButton variant="ghost" onClick={onCancel} className="!text-xs">
                  ABORT
                </NeonButton>
                <NeonButton variant="danger" onClick={onConfirm} className="!text-xs font-bold">
                  {confirmLabel}
                </NeonButton>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

