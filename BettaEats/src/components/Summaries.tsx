import { StyleSheet, Text, View } from 'react-native';

import EvidenceBadge from '@/components/ui/EvidenceBadge';
import { Colors, FontFamily, Spacing } from '@/constants/tokens';
import { levelOf } from '@/db';
import type { Claim } from '@/db/schema';
import { DIRECTION_LABELS } from '@/db/vocab';

/**
 * Claims as short everyday sentences. Claims that share a sentence are listed once, and a checked
 * claim carries its evidence grade; unchecked ones are covered by the note above the list.
 */
export default function Summaries({ claims }: { claims: Claim[] }) {
  const unique = [...new Map(claims.map((c) => [c.summary ?? c.statement, c])).entries()];

  return (
    <View style={styles.list}>
      {unique.map(([text, claim]) => (
        <View key={claim.id} style={styles.item}>
          <View style={styles.dot} />
          <View style={styles.text}>
            {claim.direction === 'protective' ? null : (
              <Text style={styles.direction}>{DIRECTION_LABELS[claim.direction]}</Text>
            )}
            <Text style={styles.sentence}>{text}</Text>
            {claim.status === 'verified' ? <EvidenceBadge level={levelOf(claim)} /> : null}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.sp2,
  },
  item: {
    flexDirection: 'row',
    gap: Spacing.sp3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.fg1,
    marginTop: 9,
  },
  text: {
    flex: 1,
    gap: 4,
  },
  direction: {
    fontFamily: FontFamily.uiBold,
    fontSize: 13,
    color: Colors.dangerFg,
  },
  sentence: {
    fontFamily: FontFamily.ui,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.fg2,
  },
});
