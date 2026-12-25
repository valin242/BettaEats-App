import { StyleSheet, Text, View } from 'react-native';

import Icon, { type IconName } from '@/components/ui/Icon';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';

type Kind = 'info' | 'corr' | 'danger';

interface Props {
  kind?: Kind;
  children: React.ReactNode;
}

const ICONS: Record<Kind, IconName> = { info: 'about', corr: 'evidence', danger: 'warning' };

export default function Disclaimer({ kind = 'info', children }: Props) {
  return (
    <View style={styles.container}>
      <Icon name={ICONS[kind]} size={20} />
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

export function DisclaimerBold({ children }: { children: React.ReactNode }) {
  return <Text style={styles.bold}>{children}</Text>;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sp3,
    alignItems: 'flex-start',
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
  },
  text: {
    flex: 1,
    fontSize: 12,
    fontFamily: FontFamily.ui,
    color: Colors.fg3,
    lineHeight: 18,
  },
  bold: {
    fontFamily: FontFamily.uiBold,
    color: Colors.fg1,
  },
});
