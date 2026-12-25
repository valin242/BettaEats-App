import { BlurView } from 'expo-blur';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Icon from '@/components/ui/Icon';
import { Colors, FontFamily, Radii, Shadows, Spacing } from '@/constants/tokens';

interface Props {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

/** A card floating over the softly blurred page. Tapping outside it, or the ×, closes it. */
export default function Popup({ visible, title, onClose, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <BlurView intensity={18} tint="dark" style={StyleSheet.absoluteFill} />
      <Pressable style={[StyleSheet.absoluteFill, styles.dim]} onPress={onClose} accessibilityLabel="Close popup" />
      <View style={styles.centre}>
        <View style={[styles.card, Shadows.float]} accessibilityViewIsModal>
          <View style={styles.head}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <TouchableOpacity
              style={styles.close}
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <Icon name="close" size={20} />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  dim: {
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.sp6,
    // Touches beside the card fall through to the backdrop, which closes the popup.
    pointerEvents: 'box-none',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    maxHeight: '80%',
    backgroundColor: Colors.bg,
    borderRadius: Radii.tile,
    padding: Spacing.sp5,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sp3,
  },
  title: {
    flex: 1,
    fontFamily: FontFamily.display,
    fontSize: 22,
    lineHeight: 28,
    color: Colors.fg1,
  },
  close: {
    width: 36,
    height: 36,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bgElev,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    gap: Spacing.sp3,
    paddingTop: Spacing.sp3,
  },
});
