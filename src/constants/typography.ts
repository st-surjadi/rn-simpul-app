/**
 * Simpul Design System — Typography Tokens
 * Derived from design-system.md v1.0
 *
 * Fonts:
 *   Display  → Playfair Display (serif)
 *   Body     → DM Sans (sans-serif)
 *   Mono     → DM Mono (monospace)
 */
import { TextStyle } from 'react-native';

// ─── Font Families ───────────────────────────────────────────────────────────

export const fontFamily = {
  display: 'PlayfairDisplay',
  displaySemiBold: 'PlayfairDisplay-SemiBold',
  displayBold: 'PlayfairDisplay-Bold',
  body: 'DMSans-Regular',
  bodyMedium: 'DMSans-Medium',
  bodySemiBold: 'DMSans-SemiBold',
  bodyBold: 'DMSans-Bold',
  mono: 'DMMono-Medium',
} as const;

// ─── Type Scale ──────────────────────────────────────────────────────────────

export const typography = {
  display: {
    fontFamily: fontFamily.displayBold,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 28 * 1.2, // 33.6
  } as TextStyle,

  heading1: {
    fontFamily: fontFamily.displayBold,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 24 * 1.25, // 30
  } as TextStyle,

  heading2: {
    fontFamily: fontFamily.displaySemiBold,
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 20 * 1.3, // 26
  } as TextStyle,

  heading3: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 17 * 1.35, // 22.95
  } as TextStyle,

  bodyLg: {
    fontFamily: fontFamily.body,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 16 * 1.6, // 25.6
  } as TextStyle,

  body: {
    fontFamily: fontFamily.body,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 14 * 1.5, // 21
  } as TextStyle,

  caption: {
    fontFamily: fontFamily.body,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 12 * 1.4, // 16.8
  } as TextStyle,

  label: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 12 * 1.2, // 14.4
    letterSpacing: 0.5,
  } as TextStyle,

  mono: {
    fontFamily: fontFamily.mono,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 13 * 1.3, // 16.9
  } as TextStyle,
} as const;

export type TypographyVariant = keyof typeof typography;
