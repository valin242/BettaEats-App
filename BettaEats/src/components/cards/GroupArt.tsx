import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { groupImages } from '@/constants/images';
import { Colors } from '@/constants/tokens';
import type { FoodGroup } from '@/db/schema';

/** The picture for a food group, filling its parent. */
export default function GroupArt({ group, emojiSize = 56 }: { group: FoodGroup; emojiSize?: number }) {
  const source = groupImages[group.id];

  return source ? (
    <Image source={source} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
  ) : (
    <View style={[StyleSheet.absoluteFill, styles.fallback]}>
      <Text style={{ fontSize: emojiSize }}>{group.emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: Colors.bgElev,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 48,
  },
});
