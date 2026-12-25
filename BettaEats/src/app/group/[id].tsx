import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ClaimItem from '@/components/ClaimItem';
import CompoundChips from '@/components/CompoundChips';
import ScienceToggle from '@/components/ScienceToggle';
import Summaries from '@/components/Summaries';
import AppBar from '@/components/ui/AppBar';
import Btn from '@/components/ui/Btn';
import Disclaimer, { DisclaimerBold } from '@/components/ui/Disclaimer';
import EvidenceBadge from '@/components/ui/EvidenceBadge';
import Icon from '@/components/ui/Icon';
import PhotoHeader, { Sheet } from '@/components/ui/PhotoHeader';
import PhotoScreen from '@/components/ui/PhotoScreen';
import Tag from '@/components/ui/Tag';
import { groupImages } from '@/constants/images';
import { Bento, Colors, FontFamily, Radii, Shadows, Spacing } from '@/constants/tokens';
import { useAppContext } from '@/context/AppContext';
import {
  byIndication,
  claimsForGroup,
  compoundsForGroup,
  foodsInGroup,
  foodSubjectNames,
  getGroup,
  levelOf,
  plainNameOf,
  prepNotesForGroup,
  verifiedCount,
} from '@/db';
import { goBack } from '@/utils/navigation';

export default function GroupDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { toggleSaved, isSaved } = useAppContext();
  const insets = useSafeAreaInsets();
  const group = getGroup(id);

  if (!group) {
    return (
      <View style={styles.container}>
        <AppBar onBack={goBack} title="" />
        <View style={styles.notFound}>
          <Text style={styles.body}>Food group not found.</Text>
        </View>
      </View>
    );
  }

  const claims = claimsForGroup(group.id);
  const compounds = compoundsForGroup(group.id);
  const foods = foodsInGroup(group.id);
  const prepNotes = prepNotesForGroup(group.id);
  const saved = isSaved('group', group.id);
  const conditions = byIndication(claims);
  // Warnings and null results are findings too, but not things the group is claimed to be good for.
  const benefits = byIndication(claims.filter((c) => c.direction === 'protective'));
  const anyVerified = verifiedCount(claims) > 0;

  return (
    <PhotoScreen
      // Turns solid as the white sheet reaches the status bar.
      solidAfter={300 - Radii.sheet - 24}
      // Outside the scroll view, so Back stays in reach on a long page.
      overlay={
        <View style={[styles.floating, { top: insets.top + Spacing.sp3 }]}>
          <TouchableOpacity
            style={[styles.round, Shadows.float]}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Icon name="back" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.round, Shadows.float, saved && styles.roundActive]}
            onPress={() => toggleSaved('group', group.id)}
            accessibilityRole="button"
            accessibilityLabel={saved ? `Remove ${group.name} from saved` : `Save ${group.name}`}
            accessibilityState={{ selected: saved }}
          >
            <Icon name="saved" color={saved ? Colors.fgOnDark : Colors.fg1} />
          </TouchableOpacity>
        </View>
      }
    >
      <PhotoHeader
        source={groupImages[group.id]}
        height={insets.top + 300}
        fallback={
          <View style={styles.heroFallback}>
            <Text style={styles.heroEmoji}>{group.emoji}</Text>
          </View>
        }
      />

      <Sheet>
        <Text style={styles.title} accessibilityRole="header">
          {group.name}
        </Text>
        {group.about ? <Text style={styles.about}>{group.about}</Text> : null}

        {benefits.length > 0 ? (
          <>
            <Text style={styles.h2}>Claimed to be good for</Text>
            <View style={styles.grid}>
              {benefits.map(({ indication }) => (
                <View key={indication.id} style={styles.condition}>
                  <Text style={styles.conditionName}>{plainNameOf(indication)}</Text>
                  {indication.plainName ? <Text style={styles.medicalName}>{indication.name}</Text> : null}
                </View>
              ))}
            </View>
            {anyVerified ? null : (
              <Text style={styles.note}>These are claims we haven’t checked against published studies yet.</Text>
            )}
          </>
        ) : null}

        <Text style={styles.h2}>Foods</Text>
        <View style={styles.tagsRow}>
          {foods.map((f) => (
            <Tag key={f.id} label={f.name} />
          ))}
        </View>

        <Text style={styles.h2}>What the research says</Text>
        {conditions.length === 0 ? (
          <Text style={styles.body}>No claims recorded for this group yet.</Text>
        ) : (
          <View style={styles.tile}>
            {conditions.map(({ indication, claims: rows }) => (
              <View key={indication.id} style={styles.finding}>
                <Text style={styles.tileHead}>{plainNameOf(indication)}</Text>
                <Summaries claims={rows} />
              </View>
            ))}
          </View>
        )}

        {compounds.length > 0 ? (
          <>
            <Text style={styles.h2}>What’s inside</Text>
            <View style={styles.tile}>
              <Text style={styles.note}>Tap a name to see what it is.</Text>
              <CompoundChips compounds={compounds} />
            </View>
          </>
        ) : null}

        {prepNotes.length > 0 ? (
          <>
            <Text style={styles.h2}>How to prepare it</Text>
            {prepNotes.map((note) => (
              <View key={note.id} style={styles.tile}>
                <Text style={styles.body}>{note.summary ?? note.text}</Text>
                <EvidenceBadge level={levelOf(note)} />
              </View>
            ))}
          </>
        ) : null}

        {claims.length > 0 ? (
          <ScienceToggle>
            {conditions.map(({ indication, claims: rows }) => (
              <View key={indication.id} style={styles.indication}>
                <Text style={styles.indicationName}>{indication.name}</Text>
                {rows.map((claim) => (
                  <View key={claim.id} style={styles.tile}>
                    <ClaimItem
                      claim={claim}
                      // Name the foods when the claim reaches beyond this group, e.g. olive oil beside berries.
                      showFoods={foodSubjectNames(claim).some((name) => name !== group.name)}
                    />
                  </View>
                ))}
              </View>
            ))}
            {prepNotes.map((note) => (
              <View key={note.id} style={styles.indication}>
                <Text style={styles.indicationName}>Preparation</Text>
                <View style={styles.tile}>
                  <Text style={styles.body}>{note.text}</Text>
                  <EvidenceBadge level={levelOf(note)} />
                </View>
              </View>
            ))}
          </ScienceToggle>
        ) : null}

        <Disclaimer kind="info">
          <DisclaimerBold>Not medical advice.</DisclaimerBold> Talk to a doctor before changing your diet,
          especially if you take medicines.
        </Disclaimer>

        <Btn variant={saved ? 'secondary' : 'primary'} full onPress={() => toggleSaved('group', group.id)}>
          {saved ? 'Saved — tap to remove' : 'Save for reference'}
        </Btn>
      </Sheet>
    </PhotoScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 96,
  },
  floating: {
    position: 'absolute',
    left: Spacing.sp4,
    right: Spacing.sp4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // Only the two buttons take touches; the gap between them still scrolls.
    pointerEvents: 'box-none',
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundActive: {
    backgroundColor: Colors.fg1,
  },
  title: {
    fontFamily: FontFamily.display,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.fg1,
    textAlign: 'center',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  about: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FontFamily.ui,
    color: Colors.fg3,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Bento.gap,
  },
  condition: {
    flexGrow: 1,
    flexBasis: '45%',
    justifyContent: 'center',
    minHeight: 76,
    backgroundColor: Colors.fg1,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
  },
  conditionName: {
    fontFamily: FontFamily.display,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.fgOnDark,
  },
  medicalName: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fgOnDark,
    opacity: 0.7,
    marginTop: 2,
  },
  note: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.fg4,
  },
  finding: {
    gap: Spacing.sp2,
    paddingVertical: Spacing.sp1,
  },
  tile: {
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
    gap: Spacing.sp2,
  },
  tileHead: {
    fontFamily: FontFamily.display,
    fontSize: 15,
    color: Colors.fg1,
  },
  body: {
    fontSize: 13.5,
    fontFamily: FontFamily.ui,
    color: Colors.fg3,
    lineHeight: 21,
  },
  h2: {
    fontFamily: FontFamily.display,
    fontSize: 20,
    color: Colors.fg1,
    marginTop: Spacing.sp3,
  },
  indication: {
    gap: Spacing.sp2,
  },
  indicationName: {
    fontSize: 11,
    fontFamily: FontFamily.uiBold,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Colors.fg4,
    marginLeft: Spacing.sp1,
  },
});
