/**
 * Fast Shimmer · Shimmer colors
 *
 * `linearGradients` is the band: the colors it fades through, left to right, spread evenly.
 * Keep the ends transparent so the band has soft edges. The bone behind it is the
 * shimmer's own `backgroundColor` (set through `style`), so the two together make the look: a white glint on grey,
 * a blue tint on pale blue, warm gold on sand, and a soft band on a dark bone.
 *
 * Colors must be hex (`#RRGGBB` or `#RRGGBBAA`) or `'transparent'`: the library reads the
 * alpha from the hex and logs "Unsupported color format" for `rgba()` and named colors.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';

type Look = 'glint' | 'blue' | 'gold' | 'night';

const LOOKS: Record<Look, { bone: string; band: string[] }> = {
  glint: { bone: '#E6E6EA', band: ['transparent', '#FFFFFFFF', 'transparent'] },
  blue: { bone: '#DCE8FF', band: ['transparent', '#3478F659', 'transparent'] },
  gold: { bone: '#F4E7CF', band: ['transparent', '#FFF6DDFF', '#F5B94266', 'transparent'] },
  night: { bone: '#2A2A2E', band: ['transparent', '#FFFFFF26', 'transparent'] },
};

const OPTIONS: { value: Look; label: string; emoji: string }[] = [
  { value: 'glint', label: 'Glint', emoji: '🤍' },
  { value: 'blue', label: 'Blue', emoji: '💙' },
  { value: 'gold', label: 'Gold', emoji: '✨' },
  { value: 'night', label: 'Night', emoji: '🌙' },
];

export function ShimmerColorsDemo() {
  const [look, setLook] = useState<Look>('glint');
  const { bone, band } = LOOKS[look];

  return (
    <DemoStage>
      <ShimmerProvider duration={1600}>
        <Showcase below={<VariantBar value={look} options={OPTIONS} onChange={setLook} />}>
          <View style={styles.header}>
            <Shimmer style={[styles.bone, styles.avatar, { backgroundColor: bone }]} linearGradients={band} />
            <View style={styles.headerText}>
              <Shimmer style={[styles.bone, styles.name, { backgroundColor: bone }]} linearGradients={band} />
              <Shimmer style={[styles.bone, styles.meta, { backgroundColor: bone }]} linearGradients={band} />
            </View>
          </View>
          <Shimmer style={[styles.bone, styles.picture, { backgroundColor: bone }]} linearGradients={band} />
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerText: { flex: 1, gap: 8 },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  name: { width: '55%', height: 14 },
  meta: { width: '35%', height: 12 },
  picture: { height: 170, borderRadius: 16, marginTop: 16 },
});
