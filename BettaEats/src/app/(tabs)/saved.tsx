import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import GroupBento from '@/components/cards/GroupBento';
import SystemCard from '@/components/cards/SystemCard';
import AppBar from '@/components/ui/AppBar';
import Btn from '@/components/ui/Btn';
import Icon from '@/components/ui/Icon';
import Screen from '@/components/ui/Screen';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';
import { useAppContext } from '@/context/AppContext';
import { getGroup, getSystem } from '@/db';
import type { BodySystem, FoodGroup } from '@/db/schema';

export default function SavedScreen() {
  const { state } = useAppContext();

  // Most recent first, which `state.saved` already carries. Entries whose record no longer
  // exists (renamed or removed from the data) are skipped rather than shown broken.
  const savedGroups = useMemo(
    () =>
      state.saved
        .filter((s) => s.kind === 'group')
        .map((s) => getGroup(s.id))
        .filter((g): g is FoodGroup => g !== undefined),
    [state.saved]
  );

  const savedSystems = useMemo(
    () =>
      state.saved
        .filter((s) => s.kind === 'system')
        .map((s) => getSystem(s.id))
        .filter((o): o is BodySystem => o !== undefined),
    [state.saved]
  );

  const total = savedGroups.length + savedSystems.length;

  return (
    <View style={styles.container}>
      <AppBar
        title="Saved"
        sub={total === 0 ? 'Nothing saved yet' : `${total} saved entr${total === 1 ? 'y' : 'ies'}`}
      />
      <Screen>
        {total === 0 ? (
          <View style={styles.empty}>
            <Icon name="saved" size={40} />
            <Text style={styles.emptyBody}>
              Tap “Save” on any food group or body system to keep it here for quick reference.
            </Text>
            <Btn onPress={() => router.push('/(tabs)/browse')}>Browse foods</Btn>
          </View>
        ) : (
          <>
            {savedGroups.length > 0 && (
              <>
                <Text style={styles.heading}>Foods</Text>
                <GroupBento groups={savedGroups} />
              </>
            )}
            {savedSystems.length > 0 && (
              <>
                <Text style={styles.heading}>Body systems</Text>
                {savedSystems.map((o) => (
                  <SystemCard key={o.id} system={o} />
                ))}
              </>
            )}
          </>
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  heading: {
    fontFamily: FontFamily.display,
    fontSize: 20,
    color: Colors.fg1,
  },
  empty: {
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    paddingVertical: Spacing.sp9,
    paddingHorizontal: Spacing.sp6,
    alignItems: 'center',
    gap: Spacing.sp4,
  },
  emptyBody: {
    fontFamily: FontFamily.ui,
    fontSize: 14,
    color: Colors.fg3,
    textAlign: 'center',
    lineHeight: 21,
    maxWidth: 280,
  },
});
