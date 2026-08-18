import React from "react";
import * as LucideIcons from "lucide-react";

// Clean display labels so every theme fits cleanly without truncation
function getCleanLabel(name) {
  if (name === "EDITORIAL / MAGAZINE") return "EDITORIAL";
  if (name === "PLAYFUL / CARTOON") return "PLAYFUL";
  if (name === "RETRO / Y2K") return "RETRO Y2K";
  if (name === "FUTURISTIC SPACE") return "FUTURISTIC";
  if (name === "COLOR EXPLOSION") return "COLOR EXPL.";
  return name;
}

export default function WheelSegment({ index, total, radius, color, label, iconName, center, textColor = "#FFFFFF" }) {
  const anglePer = 360 / total;
  const startAngle = index * anglePer;
  const endAngle = startAngle + anglePer;
  const midAngle = startAngle + anglePer / 2;

  const toXY = (deg, r) => {
    const rad = (Math.PI / 180) * (deg - 90);
    return [center + r * Math.cos(rad), center + r * Math.sin(rad)];
  };

  // Slice boundary points
  const [x1, y1] = toXY(startAngle, radius);
  const [x2, y2] = toXY(endAngle, radius);
  const largeArc = anglePer > 180 ? 1 : 0;
  const path = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

  // Spoke rotation angle with 180° flip for readable orientation on lower half
  const isBottomHalf = midAngle > 90 && midAngle < 270;
  const textRotation = isBottomHalf ? midAngle + 90 : midAngle - 90;

  // Single-line text position centered along slice spoke
  const textRadius = radius * 0.54;
  const [lx, ly] = toXY(midAngle, textRadius);

  // Icon position near outer rim
  const iconRadius = radius * 0.82;
  const [ix, iy] = toXY(midAngle, iconRadius);

  const IconComponent = iconName && LucideIcons[iconName] ? LucideIcons[iconName] : null;
  const displayText = getCleanLabel(label);

  const isLightText = textColor === "#FFFFFF" || textColor === "#F8FAFC";

  return (
    <g className="select-none transition-opacity duration-300">
      {/* Slice Background with dark border line */}
      <path
        d={path}
        fill={color}
        stroke="#040B14"
        strokeWidth="1.8"
      />

      {/* Spoke Polynesian wave subtle dividing line */}
      <line
        x1={center}
        y1={center}
        x2={x1}
        y2={y1}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />

      {/* Theme Icon near outer rim */}
      {IconComponent && (
        <g transform={`translate(${ix}, ${iy}) rotate(${midAngle - 90}) translate(-7, -7)`}>
          <IconComponent
            size={14}
            color={textColor}
            strokeWidth={2.4}
            style={{
              filter: isLightText
                ? "drop-shadow(0px 1px 3px rgba(0,0,0,0.95))"
                : "drop-shadow(0px 1px 2px rgba(255,255,255,0.9))"
            }}
          />
        </g>
      )}

      {/* Spoke Text */}
      <g transform={`translate(${lx}, ${ly}) rotate(${textRotation})`}>
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fill={textColor}
          fontSize="9.5"
          fontFamily="Space Grotesk, Outfit, sans-serif"
          fontWeight="800"
          letterSpacing="0.5"
          style={{
            filter: isLightText
              ? "drop-shadow(0px 1px 3px rgba(0,0,0,0.95)) drop-shadow(0px 0px 4px rgba(0,0,0,0.85))"
              : "drop-shadow(0px 1px 2px rgba(255,255,255,0.9))"
          }}
        >
          {displayText}
        </text>
      </g>
    </g>
  );
}
