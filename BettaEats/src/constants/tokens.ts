import type { EvidenceLevel } from '@/db/vocab';

export const Colors = {
  // Backgrounds
  bg: '#ffffff',
  /** Bento tiles and other raised areas on the white page. */
  bgElev: '#f5f5f4',
  surface: '#ffffff',

  // Foregrounds: black text, stepping down to neutral greys
  fg1: '#0b0b0b',
  fg2: '#262626',
  fg3: '#454545',
  fg4: '#666666',
  fgOnDark: '#ffffff',

  // Borders
  border1: '#e4e4e2',
  border2: '#eeeeec',

  // Status. Colour is kept only where it carries meaning.
  warnBg: '#fff6da',
  warnFg: '#6e5200',
  dangerBg: '#fdecea',
  dangerFg: '#8a1f1f',
} as const;

export const Spacing = {
  sp1: 4,
  sp2: 8,
  sp3: 12,
  sp4: 16,
  sp5: 20,
  sp6: 24,
  sp7: 32,
  sp8: 40,
  sp9: 48,
  sp10: 64,
} as const;

export const Radii = {
  /** Bento tiles. */
  tile: 24,
  /** The white sheet that slides over a photo. */
  sheet: 30,
  inner: 16,
  pill: 9999,
} as const;

/** Gap between bento tiles, and the widest the content column grows on large screens. */
export const Bento = { gap: 12, maxWidth: 600 } as const;

export const Shadows = {
  /** For controls floating over a photo or the page. */
  float: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
} as const;

export const FontFamily = {
  display: 'DMSans_700Bold',
  ui: 'DMSans_400Regular',
  uiMedium: 'DMSans_500Medium',
  uiBold: 'DMSans_700Bold',
} as const;

/**
 * Evidence badge colours. The first four come from the --evidence-* tokens in
 * colors_and_type.css; preclinical and unverified are neutral so they never read as endorsement.
 * Unverified is drawn with a dashed border to say "pending".
 */
export const EvidenceColors: Record<EvidenceLevel | 'unverified', { bg: string; fg: string; border: string }> = {
  'well-established': { bg: '#e8f5ec', fg: '#2d7a4f', border: '#90c9a4' },
  emerging: { bg: '#fef0e0', fg: '#b06010', border: '#f0a060' },
  mixed: { bg: '#fef8e7', fg: '#b07000', border: '#f0d080' },
  correlational: { bg: '#f3eaf8', fg: '#7b3fa0', border: '#c49fd8' },
  preclinical: { bg: '#f0f4f0', fg: '#5a6a5a', border: '#c8d4c8' },
  unverified: { bg: '#ffffff', fg: '#5b6e5c', border: '#a0b0a0' },
};
