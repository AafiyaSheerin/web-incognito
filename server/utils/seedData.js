// Canonical list of the 15 themes and 15 sabotages, per the WEB INCOGNITO spec.
// Icon names map to lucide-react icons on the client.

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

export const SABOTAGES = [
  { code: "01", title: "NO FLEXBOX", description: "You cannot use CSS Flexbox.", difficulty: "MEDIUM" },
  { code: "02", title: "NO GRID", description: "You cannot use CSS Grid.", difficulty: "MEDIUM" },
  { code: "03", title: "THREE COLORS ONLY", description: "Use only three colors throughout the interface.", difficulty: "HARD" },
  { code: "04", title: "ONE FONT ONLY", description: "Use only one font.", difficulty: "EASY" },
  { code: "05", title: "MOBILE FIRST", description: "The interface must be designed mobile-first.", difficulty: "EASY" },
  { code: "06", title: "NO BORDER RADIUS", description: "Do not use border-radius.", difficulty: "EASY" },
  { code: "07", title: "NO SHADOWS", description: "Do not use box-shadow or drop-shadow.", difficulty: "EASY" },
  { code: "08", title: "ANIMATION REQUIRED", description: "Implement at least three meaningful animations.", difficulty: "MEDIUM" },
  { code: "09", title: "NO IMAGES", description: "Build the interface without images.", difficulty: "MEDIUM" },
  { code: "10", title: "TYPOGRAPHY FIRST", description: "Typography must dominate the visual design.", difficulty: "MEDIUM" },
  { code: "11", title: "ONE SCREEN", description: "The entire webpage must fit within one viewport.", difficulty: "HARD" },
  { code: "12", title: "MINIMAL UI", description: "Use the fewest UI elements possible.", difficulty: "MEDIUM" },
  { code: "13", title: "REVERSE UI", description: "Create an unconventional layout/navigation system.", difficulty: "HARD" },
  { code: "14", title: "DARK ONLY", description: "The entire webpage must use a dark visual system.", difficulty: "EASY" },
  { code: "15", title: "RANDOM COLOR", description: "The system assigns a random primary color.", difficulty: "MEDIUM" },
];
