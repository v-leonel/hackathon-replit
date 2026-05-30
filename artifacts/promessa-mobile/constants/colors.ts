/**
 * Semantic design tokens for PromessaTracker Mobile.
 *
 * Mirrors the sibling web artifact (artifacts/promessa-tracker) which renders a
 * dark institutional civic-transparency theme: deep navy surfaces, bright -400
 * status accents, and an institutional blue primary. Both palettes are dark so
 * the app keeps its identity regardless of the device appearance setting.
 */

const dark = {
  // Legacy aliases
  text: "#e8eef7",
  tint: "#3b82f6",

  // Core surfaces
  background: "#0a0e17",
  foreground: "#e8eef7",

  // Cards / elevated surfaces
  card: "#131a2a",
  cardForeground: "#e8eef7",
  cardBorder: "rgba(255,255,255,0.08)",

  // Primary action color (institutional blue)
  primary: "#3b82f6",
  primaryForeground: "#ffffff",

  // Secondary surfaces
  secondary: "#1b2740",
  secondaryForeground: "#e8eef7",

  // Muted / subdued elements
  muted: "#172033",
  mutedForeground: "#94a3b8",

  // Accent highlights
  accent: "#1e293b",
  accentForeground: "#93c5fd",

  // Destructive actions
  destructive: "#f87171",
  destructiveForeground: "#ffffff",

  // Borders and inputs
  border: "rgba(255,255,255,0.08)",
  input: "#1b2740",
};

const colors = {
  light: dark,
  dark,
  // Border radius (px). Web uses rounded-xl (~12-14) for cards.
  radius: 14,
};

export default colors;
