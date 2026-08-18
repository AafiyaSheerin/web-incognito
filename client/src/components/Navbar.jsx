import { Link, useNavigate } from "react-router-dom";
import { LogOut, ShieldAlert } from "lucide-react";
import { useGame } from "../context/GameContext.jsx";
import TeFitiSymbol from "./TeFitiSymbol.jsx";

export default function Navbar() {
  const { admin, logoutAdmin } = useGame();
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-turquoise/20 bg-ocean-abyssal/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-3 font-display text-base sm:text-lg tracking-[0.25em] text-white hover:text-turquoise-glow transition-colors"
        >
          {/* Sacred Heart of Te Fiti Polynesian Insignia */}
          <div className="flex items-center justify-center w-8 h-8 rounded-lg border border-emerald-400/50 bg-emerald-500/15 shadow-[0_0_12px_rgba(16,185,129,0.4)]">
            <TeFitiSymbol size={22} />
          </div>
          <span className="font-black">
            WEB <span className="text-turquoise-glow text-glow-turquoise">INCOGNITO</span>
          </span>
        </Link>

        {admin && (
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-2 font-mono text-xs text-ocean-mist/70">
              <ShieldAlert size={14} className="text-palm-bright" />
              COMMANDER: <span className="text-white font-bold">{admin.username}</span>
            </span>
            <button
              onClick={() => {
                logoutAdmin();
                navigate("/admin/login");
              }}
              className="flex items-center gap-2 rounded-lg border border-turquoise/30 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ocean-mist/80 hover:border-coral hover:text-coral transition-colors"
            >
              <LogOut size={14} /> Disconnect
            </button>
          </div>
        )}
      </div>
    </header>
  );
}


