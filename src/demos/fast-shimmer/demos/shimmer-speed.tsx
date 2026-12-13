/**
 * Fast Shimmer · Shimmer speed
 *
 * Two knobs set the pace. `ShimmerProvider duration` is how long one sweep takes for every
 * shimmer under it (3000 ms by default). `Shimmer speed` multiplies that for one shimmer:
 * `speed={2}` sweeps twice per provider cycle. Here: a calm 2.4 s, a brisk 1.2 s, and the
 * 1.2 s provider with `speed={2}`.
 *
 * Changing `duration` doesn't restart a running provider, so the provider is remounted
 * (`key`) when the variant changes.
 */
import { useState } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useTheme } from '@/design-system';

type Pace = 'calm' | 'brisk' | 'quick';

const PACES: Record<Pace, { duration: number; speed: number }> = {
  calm: { duration: 2400, speed: 1 },
  brisk: { duration: 1200, speed: 1 },
  quick: { duration: 1200, speed: 2 },
};

const OPTIONS: { value: Pace; label: string; emoji: string }[] = [
  { value: 'calm', label: 'Calm', emoji: '🐢' },
  { value: 'brisk', label: 'Brisk', emoji: '🚶' },
  { value: 'quick', label: 'Quick', emoji: '🐇' },
];

function Bone({ style, speed }: { style: ViewStyle; speed: number }) {
  const { colors, scheme } = useTheme();
  const band = scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF';
  return (
    <Shimmer
      speed={speed}
      style={[styles.bone, { backgroundColor: colors.surfacePressed }, style]}
      linearGradients={['transparent', band, 'transparent']}
    />
  );
}

export function ShimmerSpeedDemo() {
  const [pace, setPace] = useState<Pace>('brisk');
  const { duration, speed } = PACES[pace];

  return (
    <DemoStage>
      <ShimmerProvider key={pace} duration={duration}>
        <Showcase below={<VariantBar value={pace} options={OPTIONS} onChange={setPace} />}>
          {[0, 1, 2].map((row) => (
            <View key={row} style={[styles.row, row > 0 && styles.rowGap]}>
              <Bone style={styles.avatar} speed={speed} />
              <View style={styles.text}>
                <Bone style={styles.title} speed={speed} />
                <Bone style={styles.subtitle} speed={speed} />
              </View>
            </View>
          ))}
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowGap: { marginTop: 18 },
  text: { flex: 1, gap: 8 },
  avatar: { width: 44, height: 44, borderRadius: 12 },
  title: { width: '70%', height: 14 },
  subtitle: { width: '45%', height: 12 },
});
