import { useState } from 'react';
import { Animated, Platform, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/tokens';

interface Props extends Omit<ScrollViewProps, 'onScroll'> {
  /** How far to scroll before the status bar turns solid white. */
  solidAfter?: number;
  /** Controls that stay put over the page. */
  overlay?: React.ReactNode;
}

/**
 * A scrolling page whose photo runs up under the status bar. It keeps the clock and battery
 * readable: a soft wash over the photo at rest, solid white once content would pass beneath them.
 */
export default function PhotoScreen({ children, solidAfter = 0, overlay, ...props }: Props) {
  const insets = useSafeAreaInsets();
  const [scrollY] = useState(() => new Animated.Value(0));
  const opacity = scrollY.interpolate({
    inputRange: [solidAfter, solidAfter + 24],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.page}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        {...props}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: Platform.OS !== 'web',
        })}
        scrollEventThrottle={16}
      >
        {children}
      </Animated.ScrollView>
      <View style={[styles.bar, styles.wash, { height: insets.top + 12 }]} />
      <Animated.View style={[styles.bar, styles.solid, { height: insets.top, opacity }]} />
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
  wash: {
    experimental_backgroundImage: 'linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0))',
  },
  solid: {
    backgroundColor: Colors.bg,
  },
});
