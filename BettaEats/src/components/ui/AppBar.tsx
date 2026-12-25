import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from '@/components/ui/Icon';
import { Bento, Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

interface Tab {
  id: string;
  label: string;
  count: number;
}

interface Props {
  title: string;
  sub?: string;
  tabs?: Tab[];
  activeTab?: string;
  onTab?: (id: string) => void;
  onBack?: () => void;
}

export default function AppBar({ title, sub, tabs, activeTab, onTab, onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sp4 }]}>
      <View style={styles.column}>
        {onBack ? (
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            style={styles.backBtn}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Icon name="back" />
          </TouchableOpacity>
        ) : null}
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {sub ? <Text style={styles.sub}>{sub}</Text> : null}
        {tabs && onTab ? (
          <View style={styles.tabsRow} accessibilityRole="tablist">
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.tab, active && styles.tabActive]}
                  onPress={() => onTab(t.id)}
                  activeOpacity={0.7}
                  accessibilityRole="tab"
                  aria-selected={active}
                  accessibilityLabel={`${t.label}, ${t.count}`}
                >
                  <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                    {t.label} {t.count}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg,
    paddingHorizontal: Spacing.sp4,
    paddingBottom: Spacing.sp2,
  },
  column: {
    width: '100%',
    maxWidth: Bento.maxWidth,
    alignSelf: 'center',
  },
  title: {
    fontFamily: FontFamily.display,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.fg1,
  },
  sub: {
    fontFamily: FontFamily.ui,
    fontSize: 13,
    color: Colors.fg4,
    marginTop: 2,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bgElev,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    gap: Spacing.sp2,
    marginTop: Spacing.sp4,
  },
  tab: {
    paddingHorizontal: Spacing.sp5,
    minHeight: 40,
    justifyContent: 'center',
    borderRadius: Radii.pill,
    backgroundColor: Colors.bgElev,
  },
  tabActive: {
    backgroundColor: Colors.fg1,
  },
  tabLabel: {
    fontFamily: FontFamily.uiMedium,
    fontSize: 13,
    color: Colors.fg1,
  },
  tabLabelActive: {
    color: Colors.fgOnDark,
  },
});
