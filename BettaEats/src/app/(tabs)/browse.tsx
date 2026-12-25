import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import GroupBento from '@/components/cards/GroupBento';
import SystemCard from '@/components/cards/SystemCard';
import AppBar from '@/components/ui/AppBar';
import Screen from '@/components/ui/Screen';
import { Colors } from '@/constants/tokens';
import { db } from '@/db';

// Conditions join these as a third axis with the phase-3 indication pages.
const TABS = [
  { id: 'foods', label: 'Foods', count: db.foodGroups.length },
  { id: 'organs', label: 'Systems', count: db.systems.length },
];

export default function BrowseScreen() {
  const [tab, setTab] = useState('foods');

  return (
    <View style={styles.container}>
      <AppBar title="Browse" sub="By food group or by body system" tabs={TABS} activeTab={tab} onTab={setTab} />
      <Screen key={tab}>
        {tab === 'foods' ? (
          <GroupBento groups={db.foodGroups} />
        ) : (
          db.systems.map((s) => <SystemCard key={s.id} system={s} />)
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
});
