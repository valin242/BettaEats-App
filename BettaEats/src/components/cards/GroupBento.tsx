import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import GroupTile from '@/components/cards/GroupTile';
import { Bento } from '@/constants/tokens';
import type { FoodGroup } from '@/db/schema';

const WIDE = 220;
const PAIR = 188;
const STACKED = 156;

/** Row shapes, repeated down the grid: one wide, a tall tile beside two, then a pair. */
const ROWS = [1, 3, 2] as const;

function toRows(groups: FoodGroup[]): FoodGroup[][] {
  const rows: FoodGroup[][] = [];
  for (let start = 0, i = 0; start < groups.length; i++) {
    const size = ROWS[i % ROWS.length];
    rows.push(groups.slice(start, start + size));
    start += size;
  }
  return rows;
}

export default function GroupBento({ groups }: { groups: FoodGroup[] }) {
  const open = (group: FoodGroup) => router.push(`/group/${group.id}`);

  return (
    <View style={styles.grid}>
      {toRows(groups).map((row) => {
        const [first, ...rest] = row;
        if (row.length === 1) {
          return <GroupTile key={first.id} group={first} onPress={open} wide height={WIDE} />;
        }
        return (
          <View key={first.id} style={styles.row}>
            <View style={styles.column}>
              <GroupTile
                group={first}
                onPress={open}
                height={row.length === 3 ? STACKED * 2 + Bento.gap : PAIR}
              />
            </View>
            <View style={styles.column}>
              {rest.map((g) => (
                <GroupTile key={g.id} group={g} onPress={open} height={row.length === 3 ? STACKED : PAIR} />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: Bento.gap,
  },
  row: {
    flexDirection: 'row',
    gap: Bento.gap,
  },
  column: {
    flex: 1,
    gap: Bento.gap,
  },
});
