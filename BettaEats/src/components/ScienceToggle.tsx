import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Icon from '@/components/ui/Icon';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

/** Keeps the technical wording and the papers out of the way until a reader asks for them. */
export default function ScienceToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.wrap}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
        accessibilityRole="button"
        aria-expanded={open}
      >
        <Text style={styles.label}>{open ? 'Hide the science' : 'Read the science and sources'}</Text>
        <View style={open && styles.flipped}>
          <Icon name="expand" size={20} />
        </View>
      </TouchableOpacity>
      {open ? children : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: Spacing.sp3,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingHorizontal: Spacing.sp5,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.border1,
    backgroundColor: Colors.bg,
  },
  label: {
    fontFamily: FontFamily.uiMedium,
    fontSize: 14,
    color: Colors.fg1,
  },
  flipped: {
    transform: [{ rotate: '180deg' }],
  },
});
