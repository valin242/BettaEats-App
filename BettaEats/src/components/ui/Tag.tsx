import { StyleSheet, Text } from 'react-native';

import { Colors, FontFamily, Radii } from '@/constants/tokens';

interface Props {
  label: string;
  /** White chips sit on grey tiles; grey chips sit on the white page. */
  onTile?: boolean;
}

export default function Tag({ label, onTile = false }: Props) {
  return <Text style={[styles.tag, onTile && styles.onTile]}>{label}</Text>;
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bgElev,
    color: Colors.fg1,
    fontSize: 12,
    fontFamily: FontFamily.uiMedium,
    lineHeight: 16,
    overflow: 'hidden',
  },
  onTile: {
    backgroundColor: Colors.bg,
  },
});
