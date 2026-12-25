import { StyleSheet, Text, View } from 'react-native';

import AppBar from '@/components/ui/AppBar';
import Disclaimer, { DisclaimerBold } from '@/components/ui/Disclaimer';
import EvidenceBadge from '@/components/ui/EvidenceBadge';
import Screen from '@/components/ui/Screen';
import { Bento, Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';
import { db, verifiedCount } from '@/db';
import { EVIDENCE_DESCRIPTIONS, EVIDENCE_LEVELS, UNVERIFIED_DESCRIPTION } from '@/db/vocab';

const STATS = [
  { value: db.foodGroups.length, label: 'food groups' },
  { value: db.compounds.length, label: 'compounds' },
  { value: db.claims.length, label: 'claims' },
];

export default function AboutScreen() {
  const cited = verifiedCount(db.claims);

  return (
    <View style={styles.container}>
      <AppBar title="BettaEats" sub="Evidence-based dietary health reference" />
      <Screen>
        <View style={styles.statRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.stat}>
              <Text style={styles.statNum}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.citedTile}>
          <Text style={styles.citedNum}>
            {cited} of {db.claims.length}
          </Text>
          <Text style={styles.citedLabel}>claims checked against a published source</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.h2}>How evidence is labelled</Text>
          <Text style={styles.sectionSub}>
            Every claim carries one of these. A grade is only given once a claim has been checked against its
            sources — nothing is overclaimed to make a better headline.
          </Text>
        </View>

        <View style={styles.evGrid}>
          {EVIDENCE_LEVELS.map((level) => (
            <View key={level} style={styles.evTile}>
              <EvidenceBadge level={level} />
              <Text style={styles.evBody}>{EVIDENCE_DESCRIPTIONS[level]}</Text>
            </View>
          ))}
          <View style={styles.evTile}>
            <EvidenceBadge />
            <Text style={styles.evBody}>{UNVERIFIED_DESCRIPTION}</Text>
          </View>
        </View>

        <Disclaimer kind="danger">
          <DisclaimerBold>Not medical advice.</DisclaimerBold> BettaEats summarises published research for
          education. It cannot account for your medications, conditions, or individual risk. Talk to a clinician
          before making significant dietary changes.
        </Disclaimer>

        <Text style={styles.footer}>
          Based on peer-reviewed research in nutritional biochemistry, epidemiology, and clinical dietetics.
        </Text>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  statRow: {
    flexDirection: 'row',
    gap: Bento.gap,
  },
  stat: {
    flex: 1,
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
  },
  statNum: {
    fontFamily: FontFamily.display,
    fontSize: 32,
    color: Colors.fg1,
  },
  statLabel: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fg4,
  },
  citedTile: {
    backgroundColor: Colors.fg1,
    borderRadius: Radii.tile,
    padding: Spacing.sp5,
  },
  citedNum: {
    fontFamily: FontFamily.display,
    fontSize: 32,
    color: Colors.fgOnDark,
  },
  citedLabel: {
    fontFamily: FontFamily.ui,
    fontSize: 13,
    color: Colors.fgOnDark,
  },
  intro: {
    marginTop: Spacing.sp3,
  },
  h2: {
    fontFamily: FontFamily.display,
    fontSize: 20,
    color: Colors.fg1,
  },
  sectionSub: {
    fontFamily: FontFamily.ui,
    fontSize: 13,
    color: Colors.fg4,
    lineHeight: 20,
    marginTop: 4,
  },
  evGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Bento.gap,
  },
  evTile: {
    flexGrow: 1,
    flexBasis: '45%',
    backgroundColor: Colors.bgElev,
    borderRadius: Radii.tile,
    padding: Spacing.sp4,
    gap: Spacing.sp2,
  },
  evBody: {
    fontFamily: FontFamily.ui,
    fontSize: 12,
    color: Colors.fg3,
    lineHeight: 18,
  },
  footer: {
    fontFamily: FontFamily.ui,
    fontSize: 11,
    color: Colors.fg4,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: Spacing.sp3,
  },
});
