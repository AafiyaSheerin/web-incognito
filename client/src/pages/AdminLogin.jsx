import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Lock, User } from "lucide-react";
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
  const { setAdmin } = useGame();
  const { push } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.adminLogin(username.trim(), password);
      setAdmin({ token: data.token, username: data.admin.username });
      push("Welcome back, control room ready.", "success");
      navigate("/admin/dashboard");
    } catch (err) {
      push(err.message || "INVALID CREDENTIALS", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6">
      <ThreeBackground />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <GlassCard glow className="w-full max-w-sm p-8">
          <p className="eyebrow text-center mb-2">Restricted Access</p>
          <h1 className="font-display text-center text-xl text-mist mb-8">Control Room</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mist/50">
                <User size={13} /> Username
              </label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                className="w-full rounded-lg border border-line bg-void/60 px-4 py-3 text-sm text-mist outline-none focus:border-pink/60"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mist/50">
                <Lock size={13} /> Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full rounded-lg border border-line bg-void/60 px-4 py-3 text-sm text-mist outline-none focus:border-pink/60"
              />
            </div>

            <NeonButton type="submit" className="w-full" disabled={loading}>
              {loading ? "Authenticating..." : "Enter Control Room"}
            </NeonButton>
          </form>

          <Link to="/" className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-mist/40 hover:text-pink-soft transition-colors">
            <ArrowLeft size={13} /> Back To Home
          </Link>
        </GlassCard>
      </motion.div>
    </div>
  );
}
