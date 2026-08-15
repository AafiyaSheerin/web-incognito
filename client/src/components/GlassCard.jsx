export default function GlassCard({ children, className = "", glow = false, as: Tag = "div", ...rest }) {
  return (
    <Tag
      className={`rounded-2xl border border-turquoise/25 bg-[#082535]/75 backdrop-blur-xl ${
        glow ? "shadow-[0_0_28px_rgba(0,210,184,0.4),0_0_60px_rgba(0,150,199,0.25)]" : "shadow-[0_4px_24px_rgba(4,21,31,0.6)]"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

