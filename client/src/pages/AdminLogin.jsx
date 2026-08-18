import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Lock, KeyRound, ShieldAlert, CheckCircle2 } from "lucide-react";
import ThreeBackground from "../components/ThreeBackground.jsx";
import GlassCard from "../components/GlassCard.jsx";
import NeonButton from "../components/NeonButton.jsx";
import { api } from "../services/api.js";
import { useGame } from "../context/GameContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const { setAdmin } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.adminLogin(username.trim(), password);
      setAdmin({ token: data.token, username: data.admin.username });
      setAuthenticated(true);
      push("CLEARANCE VERIFIED // WELCOME COMMANDER", "success");

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 850);
    } catch (err) {
      push(err.message || "AUTHENTICATION FAILED: INVALID CREDENTIALS", "error");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
      <ThreeBackground variant="admin-login" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <GlassCard glow glowColor="coral" className="p-8 sm:p-9 border-coral/40">
          {/* Deep Ocean Admin Badge */}
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 flex items-center justify-center w-14 h-14 rounded-2xl bg-coral/15 border-2 border-coral shadow-glow-coral">
              <ShieldAlert className="text-coral-rose animate-pulse" size={26} />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-coral font-bold">
              RESTRICTED ACCESS
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-black tracking-wider text-white text-glow">
              ADMIN LOGIN
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-ocean-mist/80 font-body">
              Access the challenge control center.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="username"
                className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ocean-mist/80 font-bold"
              >
                <Lock size={13} className="text-coral" /> ADMIN ID
              </label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                placeholder="ADMINISTRATOR"
                className="w-full rounded-xl border border-coral/30 bg-ocean-abyssal/90 px-4 py-3.5 font-mono text-sm text-white outline-none focus:border-coral focus:shadow-glow-coral placeholder:text-ocean-mist/30 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ocean-mist/80 font-bold"
              >
                <KeyRound size={13} className="text-coral" /> PASSWORD
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-coral/30 bg-ocean-abyssal/90 px-4 py-3.5 font-mono text-sm text-white outline-none focus:border-coral focus:shadow-glow-coral placeholder:text-ocean-mist/30 transition-all"
              />
            </div>

            <NeonButton
              type="submit"
              variant="coral"
              className="w-full !py-4 font-black shadow-glow-coral !text-sm"
              disabled={loading || authenticated}
            >
              {authenticated ? (
                <>
                  <CheckCircle2 size={16} /> CLEARANCE VERIFIED
                </>
              ) : loading ? (
                "VERIFYING CLEARANCE..."
              ) : (
                "LOGIN"
              )}
            </NeonButton>
          </form>

          <Link
            to="/"
            className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-ocean-mist/70 hover:text-coral transition-colors"
          >
            <ArrowLeft size={13} /> RETURN TO GATEWAY
          </Link>
        </GlassCard>
      </motion.div>
    </div>
  );
}

