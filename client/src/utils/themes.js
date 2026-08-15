// Mirrors server/utils/seedData.js — used only to render the wheel's 15
// segments and icons. The server independently decides which one is won;
// the client never selects or transmits a theme.
export const THEMES = [
  { code: "01", name: "LIGHT MODE", description: "Clean, bright and minimal.", icon: "Sun" },
  { code: "02", name: "DARK MODE", description: "Modern dark interface.", icon: "Moon" },
  { code: "03", name: "NEON", description: "Bright futuristic neon design.", icon: "Zap" },
  { code: "04", name: "GLASSMORPHISM", description: "Frosted glass, transparency and blur.", icon: "Droplets" },
  { code: "05", name: "COLOR EXPLOSION", description: "Multiple bold contrasting colors.", icon: "Palette" },
  { code: "06", name: "MONOCHROME", description: "Black, white and grey only.", icon: "Contrast" },
  { code: "07", name: "NATURE", description: "Earthy colors and organic shapes.", icon: "Leaf" },
  { code: "08", name: "GAMING UI", description: "Game-inspired interface.", icon: "Gamepad2" },
  { code: "09", name: "AI CYBERPUNK", description: "AI, holographic and cyberpunk visual language.", icon: "Cpu" },
  { code: "10", name: "LUXURY UI", description: "Premium high-end visual design.", icon: "Gem" },
  { code: "11", name: "OCEAN", description: "Aquatic and fluid visual style.", icon: "Waves" },
  { code: "12", name: "RETRO / Y2K", description: "Retro-futuristic Y2K aesthetic.", icon: "Disc3" },
  { code: "13", name: "EDITORIAL / MAGAZINE", description: "Typography-focused editorial design.", icon: "Newspaper" },
  { code: "14", name: "PLAYFUL / CARTOON", description: "Creative playful interface.", icon: "Sparkles" },
  { code: "15", name: "FUTURISTIC SPACE", description: "Space and advanced technology aesthetic.", icon: "Rocket" },
];
