import { motion } from "framer-motion";

export default function LoadingScreen({ label = "INITIALIZING WEB INCOGNITO..." }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void">
      <div className="relative h-16 w-16">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-pink/30 border-t-pink"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
        />
        <motion.span
          className="absolute inset-2 rounded-full border-2 border-violet/30 border-b-violet"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
        />
      </div>
      <p className="mt-6 font-mono text-xs tracking-[0.3em] text-pink-soft/80 uppercase">{label}</p>
    </div>
  );
}
