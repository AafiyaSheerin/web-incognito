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
  { code: "16", name: "RACING", description: "High-octane motorsport speed and track visual styling.", icon: "Gauge" },
  { code: "17", name: "MARVEL", description: "Epic cinematic comic superhero visual aesthetic.", icon: "Shield" },
];

export const SABOTAGES = [
  { code: "01", title: "DIAGONAL DESIGN", description: "Incorporate bold diagonal angles, sliced layouts, or tilted containers.", difficulty: "MEDIUM" },
  { code: "02", title: "LOWERCASE ONLY", description: "All text on the website must be strictly in lowercase letters.", difficulty: "EASY" },
  { code: "03", title: "ONE FONT ONLY", description: "Use only one font across the entire website.", difficulty: "EASY" },
  { code: "04", title: "ONE SCREEN", description: "Use a single-screen layout, but scrolling is allowed.", difficulty: "HARD" },
  { code: "05", title: "MINIMAL UI", description: "Use the fewest UI elements possible.", difficulty: "MEDIUM" },
  { code: "06", title: "ANIMATION REQUIRED", description: "Implement at least three meaningful animations.", difficulty: "MEDIUM" },
  { code: "07", title: "NO ICONS OR EMOJIS", description: "Build the entire interface without using any icons, SVGs, or emojis.", difficulty: "EASY" },
  { code: "08", title: "THREE COLORS ONLY", description: "Use only three colors throughout the entire interface.", difficulty: "HARD" },
  { code: "09", title: "NO IMAGES", description: "Build the entire interface without using images.", difficulty: "MEDIUM" },
  { code: "10", title: "ASYMMETRIC LAYOUT", description: "Design an unbalanced, creative, and non-symmetrical layout.", difficulty: "HARD" },
  { code: "11", title: "TYPOGRAPHY FIRST", description: "Typography must dominate the visual design.", difficulty: "MEDIUM" },
  { code: "12", title: "NO REPEATED COLOR", description: "Every major UI element or section must use a distinct, non-repeated color.", difficulty: "HARD" },
  { code: "13", title: "OVERLAPPING ELEMENTS", description: "Layer and overlap multiple UI cards, texts, or containers on top of each other.", difficulty: "MEDIUM" },
  { code: "14", title: "MOBILE FIRST", description: "The interface must be designed mobile-first.", difficulty: "EASY" },
  { code: "15", title: "UPPERCASE TEXT ONLY", description: "All text on the website must be strictly in uppercase/capital letters.", difficulty: "EASY" },
  { code: "16", title: "NO RECTANGLES", description: "Design the entire interface without using rectangular shapes or containers.", difficulty: "HARD" },
  { code: "17", title: "ONE HERO ONLY", description: "Build the interface around one hero as the central visual focus.", difficulty: "MEDIUM" },
];
