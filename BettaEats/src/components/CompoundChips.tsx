import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Icon from '@/components/ui/Icon';
import Popup from '@/components/ui/Popup';
import { Colors, FontFamily, Radii, Spacing } from '@/constants/tokens';
import { sourcesOfCompound } from '@/db';
import type { Compound } from '@/db/schema';

/** The compounds in a food, each opening a plain-language explanation. */
export default function CompoundChips({ compounds }: { compounds: Compound[] }) {
  const [open, setOpen] = useState<Compound | null>(null);
  // The popup keeps showing the last compound while it fades out.
  const [shown, setShown] = useState<Compound | null>(null);

  const show = (compound: Compound) => {
    setShown(compound);
    setOpen(compound);
  };

  const sources = shown ? sourcesOfCompound(shown.id) : [];

  return (
    <>
      <View style={styles.row}>
        {compounds.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={styles.chip}
            onPress={() => show(c)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`${c.name}. What is it?`}
          >
            <Text style={styles.name}>{c.name}</Text>
            <Icon name="about" size={16} color={Colors.fg4} />
          </TouchableOpacity>
        ))}
      </View>

      <Popup visible={open !== null} title={shown?.name ?? ''} onClose={() => setOpen(null)}>
        <Text style={styles.about}>{shown?.about ?? 'No plain-language description yet.'}</Text>
        {shown?.kind === 'class' ? <Text style={styles.note}>This is a family of related compounds.</Text> : null}
        {sources.length > 0 ? <Text style={styles.note}>Found in: {sources.join(', ')}</Text> : null}
      </Popup>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sp2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: Spacing.sp3,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bg,
  },
  name: {
    fontFamily: FontFamily.uiMedium,
    fontSize: 14,
    color: Colors.fg1,
  },
  about: {
    fontFamily: FontFamily.ui,
    fontSize: 16,
    lineHeight: 25,
    color: Colors.fg2,
  },
  note: {
    fontFamily: FontFamily.ui,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.fg4,
  },
});
