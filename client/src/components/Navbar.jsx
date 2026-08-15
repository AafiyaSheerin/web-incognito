import { Link, useNavigate } from "react-router-dom";
import { LogOut, ShieldCheck, Compass } from "lucide-react";
import { useGame } from "../context/GameContext.jsx";

export default function Navbar() {
  const { admin, logoutAdmin } = useGame();
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-turquoise/20 bg-[#04151F]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 font-display text-lg tracking-[0.25em] text-mist hover:text-turquoise transition-colors">
          <img src="/te-fiti.png" alt="Te Fiti" className="w-7 h-7 object-contain" />
          WEB<span className="text-turquoise text-glow">INCOGNITO</span>
        </Link>

        {admin && (
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-2 font-mono text-xs text-mist/70">
              <ShieldCheck size={14} className="text-turquoise" />
              {admin.username}
            </span>
            <button
              onClick={() => {
                logoutAdmin();
                navigate("/admin/login");
              }}
              className="flex items-center gap-2 rounded-full border border-turquoise/30 px-4 py-2 font-mono text-xs uppercase tracking-wider text-mist/80 hover:border-turquoise hover:text-turquoise transition-colors"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

