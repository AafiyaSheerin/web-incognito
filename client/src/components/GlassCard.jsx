export default function GlassCard({
  children,
  className = "",
  glow = false,
  glowColor = "turquoise", // "turquoise" | "sunset" | "coral" | "emerald" | "amber" | "cyan"
  showCorners = true,
  as: Tag = "div",
  ...rest
}) {
  const getGlowClass = () => {
    if (!glow) return "shadow-[0_8px_32px_rgba(0,0,0,0.7)]";
    switch (glowColor) {
      case "coral":
      case "crimson":
        return "shadow-glow-coral border-coral/50";
      case "sunset":
      case "amber":
        return "shadow-glow-sunset border-sunset/50";
      case "emerald":
      case "palm":
        return "shadow-glow-palm border-palm/50";
      case "gold":
        return "shadow-glow-gold border-sunset-gold/50";
      case "turquoise":
      case "cyan":
      default:
        return "shadow-glow-turquoise border-turquoise/50";
    }
  };

  return (
    <Tag
      className={`relative rounded-2xl border border-turquoise/25 bg-volcanic-card backdrop-blur-xl transition-all duration-300 ${getGlowClass()} ${className}`}
      {...rest}
    >
      {showCorners && (
        <>
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-turquoise-glow/70 pointer-events-none rounded-tl-sm" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-turquoise-glow/70 pointer-events-none rounded-tr-sm" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-turquoise-glow/70 pointer-events-none rounded-bl-sm" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-turquoise-glow/70 pointer-events-none rounded-br-sm" />
        </>
      )}
      {children}
    </Tag>
  );
}


