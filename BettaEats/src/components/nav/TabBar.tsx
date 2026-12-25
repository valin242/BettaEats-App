import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon, { type IconName } from '@/components/ui/Icon';
import { Bento, Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'index', label: 'Search', icon: 'search' },
  { name: 'browse', label: 'Browse', icon: 'browse' },
  { name: 'saved', label: 'Saved', icon: 'saved' },
  { name: 'about', label: 'About', icon: 'about' },
];

export default function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, Spacing.sp3);

  const currentRoute = state.routes[state.index]?.name;

  const goTo = (name: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const event = navigation.emit({ type: 'tabPress', target: name, canPreventDefault: true });
    if (!event.defaultPrevented) {
      navigation.navigate({ name, merge: true } as never);
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      <View style={styles.row}>
        {TABS.map((tab) => {
          const active = currentRoute === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.item}
              onPress={() => goTo(tab.name)}
              activeOpacity={0.7}
              accessibilityRole="tab"
              aria-selected={active}
              accessibilityLabel={tab.label}
            >
              <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                <Icon name={tab.icon} color={active ? Colors.fgOnDark : Colors.fg4} />
              </View>
              <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg,
    paddingTop: Spacing.sp2,
    paddingHorizontal: Spacing.sp2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border1,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: Bento.maxWidth,
    alignSelf: 'center',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    minHeight: 48,
    gap: 3,
  },
  iconWrap: {
    width: 52,
    height: 32,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: Colors.fg1,
  },
  label: {
    fontFamily: FontFamily.ui,
    fontSize: 11,
    color: Colors.fg4,
  },
  labelActive: {
    fontFamily: FontFamily.uiBold,
    color: Colors.fg1,
  },
});
