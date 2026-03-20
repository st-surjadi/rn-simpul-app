/**
 * Simpul Design System — Theme Tokens
 * Derived from design-system.md v1.0
 */

// ─── Primitive Colors ────────────────────────────────────────────────────────

export const colors = {
  ropeBrown: "#A0724A",
  lightRope: "#C4956A",
  softBrick: "#BC6351",
  sage: "#6B8C6F",
  cream: "#F5EFE3",
  sand: "#EDE6D8",
  ink: "#2A1F14",
  inkMuted: "#7A6555",
  surfaceWhite: "#FDFAF6",
} as const;

// ─── Semantic Tokens ─────────────────────────────────────────────────────────

export const background = {
  app: "#F5EFE3",
  card: "#EDE6D8",
  surface: "#FDFAF6",
  input: "#FDFAF6",
} as const;

export const text = {
  primary: "#2A1F14",
  secondary: "#7A6555",
  disabled: "#B8A898",
  onAccent: "#FDFAF6",
} as const;

export const accent = {
  primary: "#A0724A",
  primaryHover: "#C4956A",
  danger: "#BC6351",
  success: "#6B8C6F",
} as const;

export const border = {
  default: "#D9CEBD",
  strong: "#B8A898",
} as const;

// ─── Spacing (4px base) ──────────────────────────────────────────────────────

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

// ─── Border Radius ───────────────────────────────────────────────────────────

export const radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

// ─── Elevation / Shadows ─────────────────────────────────────────────────────

export const shadow = {
  sm: {
    shadowColor: "#2A1F14",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: "#2A1F14",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: "#2A1F14",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
  },
} as const;

// ─── Icon Sizes ──────────────────────────────────────────────────────────────

export const iconSize = {
  inline: 16,
  standard: 20,
  tabBar: 24,
} as const;

// ─── Component Sizes ─────────────────────────────────────────────────────────

export const componentSize = {
  buttonHeight: 48,
  buttonHeightCompact: 36,
  inputHeight: 48,
} as const;

// ─── Unified Theme Object ────────────────────────────────────────────────────

export const theme = {
  colors,
  background,
  text,
  accent,
  border,
  spacing,
  radius,
  shadow,
  iconSize,
  componentSize,
} as const;

export type Theme = typeof theme;
