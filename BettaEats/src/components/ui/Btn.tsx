import { StyleSheet, Text, TouchableOpacity, type ViewStyle } from 'react-native';

import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  full?: boolean;
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export default function Btn({
  variant = 'primary',
  size = 'md',
  full,
  children,
  onPress,
  style,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        size === 'sm' && styles.sm,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        full && styles.full,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
    >
      <Text style={[styles.label, size === 'sm' && styles.labelSm, variant !== 'primary' && styles.labelAlt]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    paddingHorizontal: Spacing.sp6,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: Spacing.sp2,
  },
  sm: {
    height: 36,
    paddingHorizontal: Spacing.sp4,
  },
  primary: {
    backgroundColor: Colors.fg1,
  },
  secondary: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.fg1,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  full: {
    width: '100%',
  },
  label: {
    fontFamily: FontFamily.uiBold,
    fontSize: 14,
    color: Colors.fgOnDark,
  },
  labelSm: {
    fontSize: 12,
  },
  labelAlt: {
    color: Colors.fg1,
  },
});
