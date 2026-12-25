import type { ImageSourcePropType } from 'react-native';

/* Sources and licence: assets/images/food/CREDITS.md */

/** The full-bleed photo behind the home and onboarding screens. */
export const heroImage: ImageSourcePropType | undefined = require('@/assets/images/food/avocado.jpg');

/** Where to crop the hero so the avocado stays in frame below the headline. */
export const heroPosition = { top: '80%', left: '50%' } as const;

/** The welcome screen's headline is longer, so the avocado sits lower there. */
export const welcomePosition = { top: '66%', left: '50%' } as const;

/** A photo per food group, by group id. A group without one falls back to its emoji. */
export const groupImages: Partial<Record<string, ImageSourcePropType>> = {
  cruciferous: require('@/assets/images/food/cruciferous.jpg'),
  allium: require('@/assets/images/food/allium.jpg'),
  berry: require('@/assets/images/food/berry.jpg'),
  leafy: require('@/assets/images/food/leafy.jpg'),
  tea: require('@/assets/images/food/tea.jpg'),
  spice: require('@/assets/images/food/spice.jpg'),
  legume: require('@/assets/images/food/legume.jpg'),
  grain: require('@/assets/images/food/grain.jpg'),
  fermented: require('@/assets/images/food/fermented.jpg'),
};
