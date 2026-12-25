import { Image, type ImageContentPosition } from 'expo-image';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Bento, Colors, Radii } from '@/constants/tokens';

interface Props {
  source?: ImageSourcePropType;
  height: number;
  /** Fills the header when there is no photo. */
  fallback?: React.ReactNode;
  /** Drawn over the photo. */
  children?: React.ReactNode;
  /** Which part of the photo to keep when it is cropped. */
  position?: ImageContentPosition;
}

/** A full-bleed photo that the white <Sheet> below slides over. */
export default function PhotoHeader({ source, height, fallback, children, position = 'center' }: Props) {
  return (
    <View style={{ height }}>
      {/* Held to the content column, so a wide window doesn't blow the photo up. */}
      <View style={[StyleSheet.absoluteFill, styles.centred]}>
        <View style={styles.frame}>
          {source ? (
            <Image
              source={source}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition={position}
              transition={150}
            />
          ) : (
            fallback
          )}
        </View>
      </View>
      {children}
    </View>
  );
}

export function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.sheet}>
      <View style={styles.column}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  centred: {
    alignItems: 'center',
  },
  frame: {
    flex: 1,
    width: '100%',
    maxWidth: Bento.maxWidth + 32,
    overflow: 'hidden',
    backgroundColor: Colors.bgElev,
  },
  sheet: {
    marginTop: -Radii.sheet,
    borderTopLeftRadius: Radii.sheet,
    borderTopRightRadius: Radii.sheet,
    backgroundColor: Colors.bg,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 32,
  },
  column: {
    width: '100%',
    maxWidth: Bento.maxWidth,
    alignSelf: 'center',
    gap: Bento.gap,
  },
});
