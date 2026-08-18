import { motion } from "framer-motion";
import { Compass } from "lucide-react";

export default function LoadingScreen({ label = "EXPLORING TROPICAL SECTORS..." }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ocean-abyssal">
      <div className="relative flex items-center justify-center h-20 w-20">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-turquoise/30 border-t-turquoise"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
        />
        <motion.span
          className="absolute inset-3 rounded-full border-2 border-sunset-gold/30 border-b-sunset-gold"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        />
        <Compass size={22} className="text-sunset-gold animate-spin" style={{ animationDuration: "14s" }} />
      </div>
      <p className="mt-6 font-mono text-xs tracking-[0.35em] text-turquoise-bright uppercase font-bold">
        {label}
      </p>
    </div>
  );
}

