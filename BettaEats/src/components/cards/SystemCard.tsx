import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ClaimItem from '@/components/ClaimItem';
import ScienceToggle from '@/components/ScienceToggle';
import Summaries from '@/components/Summaries';
import Icon from '@/components/ui/Icon';
import Tag from '@/components/ui/Tag';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';
import { useAppContext } from '@/context/AppContext';
import { claimsForSystem, foodSubjectNames, plainNameOf, topFoodsForSystem, verifiedCount } from '@/db';
import type { BodySystem } from '@/db/schema';

/** A body system, with one expandable row per condition it covers — the "what should I eat for X" view. */
export default function SystemCard({ system }: { system: BodySystem }) {
  const { isSaved, toggleSaved } = useAppContext();
  const [openRow, setOpenRow] = useState<string | null>(null);
  const rows = claimsForSystem(system.id);
  const saved = isSaved('system', system.id);

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <View style={styles.emojiWrap}>
          <Text style={styles.emoji}>{system.emoji}</Text>
        </View>
        <View style={styles.titleText}>
          <Text style={styles.name}>{system.name}</Text>
          <Text style={styles.subLabel}>Most-mentioned foods</Text>
        </View>
        <TouchableOpacity
          style={[styles.save, saved && styles.saveActive]}
          onPress={() => toggleSaved('system', system.id)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={saved ? `Remove ${system.name} from saved` : `Save ${system.name}`}
          accessibilityState={{ selected: saved }}
        >
          <Icon name="saved" size={20} color={saved ? Colors.fgOnDark : Colors.fg1} />
        </TouchableOpacity>
      </View>

      <View style={styles.tagsRow}>
        {topFoodsForSystem(system.id).map((name) => (
          <Tag key={name} label={name} onTile />
        ))}
      </View>

      <View style={styles.rows}>
        {rows.map(({ indication, claims }) => {
          const open = openRow === indication.id;
          return (
            <View key={indication.id} style={styles.row}>
              <TouchableOpacity
                style={styles.rowHeader}
                onPress={() => setOpenRow(open ? null : indication.id)}
                activeOpacity={0.7}
                accessibilityRole="button"
                aria-expanded={open}
              >
                <Text style={styles.rowTitle}>{plainNameOf(indication)}</Text>
                <View style={open && styles.chevOpen}>
                  <Icon name="expand" size={20} />
                </View>
              </TouchableOpacity>
              {open ? (
                <View style={styles.panel}>
                  {verifiedCount(claims) === 0 ? (
                    <Text style={styles.unchecked}>Not yet checked against published studies.</Text>
                  ) : null}
                  <Summaries claims={claims} />
                  <Text style={styles.foods}>
                    <Text style={styles.foodsLabel}>Foods: </Text>
                    {[...new Set(claims.flatMap(foodSubjectNames))].join(', ')}
                  </Text>
                  <ScienceToggle>
                    {claims.map((claim) => (
                      <View key={claim.id} style={styles.claim}>
                        <ClaimItem claim={claim} showFoods />
                      </View>
                    ))}
                  </ScienceToggle>
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp3,
  },
  head: {
    flexDirection: 'row',
    gap: Spacing.sp3,
    alignItems: 'center',
    padding: Spacing.sp1,
  },
  emojiWrap: {
    width: 52,
    height: 52,
    borderRadius: Radii.inner,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
    lineHeight: 34,
  },
  titleText: {
    flex: 1,
  },
  name: {
    fontFamily: FontFamily.display,
    fontSize: 17,
    color: Colors.fg1,
  },
  subLabel: {
    fontSize: 12,
    fontFamily: FontFamily.ui,
    color: Colors.fg4,
    marginTop: 2,
  },
  save: {
    width: 40,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveActive: {
    backgroundColor: Colors.fg1,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: Spacing.sp3,
  },
  rows: {
    marginTop: Spacing.sp3,
    gap: 6,
  },
  row: {
    backgroundColor: Colors.bg,
    borderRadius: Radii.inner,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sp2,
    paddingHorizontal: Spacing.sp4,
    minHeight: 48,
  },
  rowTitle: {
    fontFamily: FontFamily.uiMedium,
    fontSize: 14,
    color: Colors.fg1,
    flex: 1,
  },
  chevOpen: {
    transform: [{ rotate: '180deg' }],
  },
  panel: {
    padding: Spacing.sp4,
    paddingTop: 0,
    gap: Spacing.sp3,
  },
  unchecked: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fg4,
  },
  foods: {
    fontFamily: FontFamily.ui,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.fg3,
  },
  foodsLabel: {
    fontFamily: FontFamily.uiBold,
    color: Colors.fg1,
  },
  claim: {
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.inner,
    padding: Spacing.sp3,
  },
});
