import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';

import { Bento, Colors, Spacing } from '@/constants/tokens';

/** A scrolling white page whose content stays in one readable column on wide screens. */
export default function Screen({ children, ...props }: ScrollViewProps) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      {...props}
    >
      <View style={styles.column}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    paddingHorizontal: Spacing.sp4,
    paddingTop: Spacing.sp2,
    paddingBottom: Spacing.sp7,
  },
  column: {
    width: '100%',
    maxWidth: Bento.maxWidth,
    alignSelf: 'center',
    gap: Bento.gap,
  },
});
