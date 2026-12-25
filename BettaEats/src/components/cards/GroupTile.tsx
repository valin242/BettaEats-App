import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import GroupArt from '@/components/cards/GroupArt';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';
import { claimsForGroup, foodsInGroup, indicationsOf, plainNameOf } from '@/db';
import type { FoodGroup } from '@/db/schema';

interface Props {
  group: FoodGroup;
  onPress: (group: FoodGroup) => void;
  /** Wide tiles span the column and have room to list the foods as well. */
  wide?: boolean;
  height: number;
}

/** A food group as a bento tile: its photo, with a white label carrying the name in black. */
export default function GroupTile({ group, onPress, wide = false, height }: Props) {
  const foods = foodsInGroup(group.id).map((f) => f.name).join(', ');
  // Only protective claims: a warning, such as a medicine interaction, is not something a food helps with.
  const protective = claimsForGroup(group.id).filter((c) => c.direction === 'protective');
  const conditions = indicationsOf(protective).map(plainNameOf);
  // Name whole conditions and count the rest, rather than cutting one off mid-word.
  const named = conditions.slice(0, wide ? 3 : 2);
  const more = conditions.length - named.length;
  const claimed = `${wide ? 'Claimed to help' : 'Claimed for'}: ${named.join(', ')}${more > 0 ? ` +${more} more` : ''}`;

  return (
    <TouchableOpacity
      style={[styles.tile, { height }]}
      onPress={() => onPress(group)}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={`${group.name}. ${foods}. Claimed to help: ${conditions.join(', ')}`}
      accessibilityHint="Opens the full entry"
    >
      <GroupArt group={group} />
      <View style={styles.label}>
        <Text style={[styles.name, wide && styles.nameWide]} numberOfLines={2}>
          {group.name}
        </Text>
        {conditions.length > 0 ? (
          <Text style={styles.detail} numberOfLines={wide ? 2 : 3}>
            {claimed}
          </Text>
        ) : null}
        {wide ? (
          <Text style={styles.summary} numberOfLines={1}>
            {foods}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: Radii.tile,
    overflow: 'hidden',
    backgroundColor: Colors.bgElev,
    justifyContent: 'flex-end',
  },
  label: {
    margin: Spacing.sp2,
    paddingHorizontal: Spacing.sp3,
    paddingVertical: Spacing.sp2,
    borderRadius: Radii.inner,
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
  name: {
    fontFamily: FontFamily.display,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.fg1,
  },
  nameWide: {
    fontSize: 19,
    lineHeight: 24,
  },
  detail: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fg3,
    marginTop: 2,
  },
  summary: {
    fontFamily: FontFamily.ui,
    fontSize: 11,
    color: Colors.fg4,
    marginTop: 2,
  },
});
