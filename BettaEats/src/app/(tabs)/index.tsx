import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import GroupBento from '@/components/cards/GroupBento';
import SystemCard from '@/components/cards/SystemCard';
import Disclaimer, { DisclaimerBold } from '@/components/ui/Disclaimer';
import Icon from '@/components/ui/Icon';
import PhotoHeader, { Sheet } from '@/components/ui/PhotoHeader';
import PhotoScreen from '@/components/ui/PhotoScreen';
import { heroImage, heroPosition } from '@/constants/images';
import { Bento, Colors, FontFamily, Radii, Shadows, Spacing } from '@/constants/tokens';
import { db, search } from '@/db';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const trimmed = query.trim();
  const { groups, systems } = useMemo(() => search(query), [query]);
  const total = groups.length + systems.length;

  return (
    <PhotoScreen
      keyboardDismissMode="on-drag"
      // Let the first tap on a result open it, rather than only closing the keyboard.
      keyboardShouldPersistTaps="handled"
    >
      {/* The photo gives up most of its height once there is a query, so results are visible. */}
      <PhotoHeader source={heroImage} height={insets.top + (trimmed ? 240 : 440)} position={trimmed ? 'top' : heroPosition}>
        <View style={[styles.hero, { paddingTop: insets.top + Spacing.sp6 }]}>
          <Text style={styles.title}>Food as{'\n'}Medicine</Text>
          <View style={[styles.searchWrap, Shadows.float, focused && styles.searchFocused]}>
            <Icon name="search" size={20} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Foods, compounds, conditions"
              accessibilityLabel="Search foods, compounds, and conditions"
              placeholderTextColor={Colors.fg4}
              returnKeyType="search"
            />
            {query ? (
              <TouchableOpacity
                onPress={() => setQuery('')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Icon name="close" size={20} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </PhotoHeader>

      <Sheet>
        {trimmed && total === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No matches for “{trimmed}”</Text>
            <Text style={styles.emptyBody}>
              The database covers {db.foodGroups.length} food groups, {db.compounds.length} compounds, and{' '}
              {db.indications.length} conditions so far. Try a compound like “sulforaphane” or a condition like
              “blood pressure”.
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.heading} accessibilityLiveRegion="polite">
              {trimmed ? `${total} result${total === 1 ? '' : 's'} for “${trimmed}”` : 'Food groups'}
            </Text>

            <GroupBento groups={groups} />

            {systems.length > 0 && (
              <>
                <Text style={styles.heading}>Body systems</Text>
                {systems.map((s) => (
                  <SystemCard key={s.id} system={s} />
                ))}
              </>
            )}
          </>
        )}

        <Disclaimer kind="info">
          <DisclaimerBold>Educational reference only.</DisclaimerBold> Consult a healthcare provider before
          significant dietary changes, especially if managing a condition or taking medications.
        </Disclaimer>
      </Sheet>
    </PhotoScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: Radii.sheet + Spacing.sp3,
    width: '100%',
    maxWidth: Bento.maxWidth + Spacing.sp4 * 2,
    alignSelf: 'center',
    paddingHorizontal: Spacing.sp4,
    gap: Spacing.sp4,
  },
  title: {
    fontFamily: FontFamily.display,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -0.5,
    color: Colors.fg1,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sp2,
    backgroundColor: Colors.bg,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.sp4,
    height: 52,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  searchFocused: {
    borderColor: Colors.fg1,
  },
  searchInput: {
    // The pill's black border is the focus ring, so drop the browser's inner one.
    outlineStyle: 'solid',
    outlineWidth: 0,
    flex: 1,
    height: '100%',
    color: Colors.fg1,
    fontSize: 14,
    fontFamily: FontFamily.ui,
  },
  heading: {
    fontFamily: FontFamily.display,
    fontSize: 20,
    color: Colors.fg1,
  },
  empty: {
    paddingVertical: Spacing.sp8,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: FontFamily.display,
    fontSize: 18,
    color: Colors.fg1,
    textAlign: 'center',
  },
  emptyBody: {
    fontFamily: FontFamily.ui,
    fontSize: 13,
    color: Colors.fg4,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
    maxWidth: 300,
  },
});
