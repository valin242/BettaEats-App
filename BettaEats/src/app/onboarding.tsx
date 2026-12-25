import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Btn from '@/components/ui/Btn';
import Icon, { type IconName } from '@/components/ui/Icon';
import PhotoHeader, { Sheet } from '@/components/ui/PhotoHeader';
import PhotoScreen from '@/components/ui/PhotoScreen';
import { heroImage, welcomePosition } from '@/constants/images';
import { useAppContext } from '@/context/AppContext';
import { Bento, Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

const FEATURES: { icon: IconName; h: string; s: string }[] = [
  {
    icon: 'search',
    h: 'Look up any food',
    s: 'What it contains, what it protects, and how to prepare it, from peer-reviewed research.',
  },
  {
    icon: 'browse',
    h: 'Search by condition',
    s: 'Find what protects the heart, brain and gut.',
  },
  {
    icon: 'evidence',
    h: 'Honest evidence labels',
    s: 'Well-established, emerging, correlational. Never overclaimed.',
  },
];

export default function OnboardingScreen() {
  const { setOnboarded } = useAppContext();
  const insets = useSafeAreaInsets();

  const handleStart = () => {
    setOnboarded();
    router.replace('/(tabs)');
  };

  const [first, ...rest] = FEATURES;
  const tile = (f: (typeof FEATURES)[number]) => (
    <View key={f.h} style={styles.tile}>
      <Icon name={f.icon} size={24} />
      <Text style={styles.featureHead}>{f.h}</Text>
      <Text style={styles.featureSub}>{f.s}</Text>
    </View>
  );

  return (
    <PhotoScreen>
      <PhotoHeader source={heroImage} height={insets.top + 420} position={welcomePosition}>
        <View style={[styles.hero, { paddingTop: insets.top + Spacing.sp5 }]}>
          <Text style={styles.headline}>Eat for the body{'\n'}you’re building.</Text>
        </View>
      </PhotoHeader>

      <Sheet>
        {tile(first)}
        <View style={styles.row}>{rest.map(tile)}</View>

        <Btn full onPress={handleStart}>
          Get started
        </Btn>

        <Text style={styles.disclaimer}>Educational reference only — not medical advice.</Text>
      </Sheet>
    </PhotoScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    maxWidth: Bento.maxWidth + Spacing.sp4 * 2,
    alignSelf: 'center',
    paddingHorizontal: Spacing.sp5,
  },
  headline: {
    fontFamily: FontFamily.display,
    fontSize: 36,
    lineHeight: 41,
    letterSpacing: -0.5,
    color: Colors.fg1,
  },
  row: {
    flexDirection: 'row',
    gap: Bento.gap,
  },
  tile: {
    flexGrow: 1,
    flexShrink: 1,
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
    gap: 4,
  },
  featureHead: {
    fontFamily: FontFamily.display,
    fontSize: 15,
    color: Colors.fg1,
    marginTop: Spacing.sp1,
  },
  featureSub: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fg4,
    lineHeight: 18,
  },
  disclaimer: {
    fontFamily: FontFamily.ui,
    fontSize: 11,
    color: Colors.fg4,
    textAlign: 'center',
  },
});
