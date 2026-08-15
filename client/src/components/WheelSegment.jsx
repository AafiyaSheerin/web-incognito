import React from "react";
import * as LucideIcons from "lucide-react";

// Determine high-contrast text color based on slice background
function getTextColor(bgColor) {
  if (bgColor === "#F5F3FF" || bgColor === "#FF7AC1") {
    return "#0F172A"; // Dark slate navy for light slices
  }
  return "#FFFFFF"; // Crisp white for dark slices
}

// Clean labels so every theme fits perfectly on a single line without truncation
function getCleanLabel(name) {
  if (name === "EDITORIAL / MAGAZINE") return "EDITORIAL";
  if (name === "PLAYFUL / CARTOON") return "PLAYFUL";
  if (name === "RETRO / Y2K") return "RETRO Y2K";
  if (name === "FUTURISTIC SPACE") return "FUTURISTIC";
  if (name === "COLOR EXPLOSION") return "COLOR EXPL.";
  return name;
}

// Renders one pie-slice <g> for the SpinWheel SVG.
export default function WheelSegment({ index, total, radius, color, label, iconName, center }) {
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

  // Spoke rotation angle with smart 180° flip for lower half
  const isBottomHalf = midAngle > 90 && midAngle < 270;
  const textRotation = isBottomHalf ? midAngle + 90 : midAngle - 90;

  // Single-line text position centered along slice spoke
  const textRadius = radius * 0.54;
  const [lx, ly] = toXY(midAngle, textRadius);

  // Icon position near outer rim
  const iconRadius = radius * 0.84;
  const [ix, iy] = toXY(midAngle, iconRadius);

  const textColor = getTextColor(color);
  const IconComponent = iconName && LucideIcons[iconName] ? LucideIcons[iconName] : null;
  const displayText = getCleanLabel(label);

  return (
    <g className="select-none">
      {/* Slice Background */}
      <path
        d={path}
        fill={color}
        stroke="#05030A"
        strokeWidth="1.5"
      />

      {/* Theme Icon near outer rim */}
      {IconComponent && (
        <g transform={`translate(${ix}, ${iy}) rotate(${midAngle - 90}) translate(-7, -7)`}>
          <IconComponent
            size={14}
            color={textColor}
            strokeWidth={2.2}
            style={{
              filter: textColor === "#FFFFFF"
                ? "drop-shadow(0px 1px 2px rgba(0,0,0,0.8))"
                : "drop-shadow(0px 1px 1px rgba(255,255,255,0.7))"
            }}
          />
        </g>
      )}

      {/* Single-line Spoke Text (Never truncated, high contrast, right-side up) */}
      <g transform={`translate(${lx}, ${ly}) rotate(${textRotation})`}>
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fill={textColor}
          fontSize="9.5"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="0.4"
          style={{
            filter: textColor === "#FFFFFF"
              ? "drop-shadow(0px 1px 3px rgba(0,0,0,0.9))"
              : "drop-shadow(0px 1px 2px rgba(255,255,255,0.8))"
          }}
        >
          {displayText}
        </text>
      </g>
    </g>
  );
}



