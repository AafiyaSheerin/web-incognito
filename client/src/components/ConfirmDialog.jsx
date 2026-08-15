import { AnimatePresence, motion } from "framer-motion";
import GlassCard from "./GlassCard.jsx";
import NeonButton from "./NeonButton.jsx";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ open, title, description, confirmLabel = "CONFIRM", onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-void/80 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <GlassCard glow className="max-w-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="text-pink-soft" size={20} />
                <h3 className="font-display text-sm uppercase tracking-wider">{title}</h3>
              </div>
              <p className="text-sm text-mist/70 mb-6">{description}</p>
              <div className="flex justify-end gap-3">
                <NeonButton variant="ghost" onClick={onCancel}>Cancel</NeonButton>
                <NeonButton variant="danger" onClick={onConfirm}>{confirmLabel}</NeonButton>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
