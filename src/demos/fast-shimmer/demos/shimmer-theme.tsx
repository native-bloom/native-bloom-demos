/**
 * Fast Shimmer · Shimmer theme
 *
 * `ShimmerProvider gradientConfig={{ colors, start, end }}` sets the band for every shimmer
 * under it, so the skeleton below uses plain `<Shimmer />` with no props. Build the config
 * from the color scheme and the whole app's skeletons follow light and dark mode: a white
 * glint on light grey, a 14% white band on dark grey. The provider's config wins over a
 * shimmer's own `linearGradients`, `gradientStart` and `gradientEnd` (1.3.5).
 *
 * The chips switch the app theme to show both; leaving the demo restores your setting.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useTheme, type ThemeMode } from '@/design-system';

const GRADIENTS = {
  light: { colors: ['transparent', '#FFFFFFFF', 'transparent'] },
  dark: { colors: ['transparent', '#FFFFFF24', 'transparent'] },
};

const OPTIONS: { value: 'light' | 'dark'; label: string; emoji: string }[] = [
  { value: 'light', label: 'Light', emoji: '☀️' },
  { value: 'dark', label: 'Dark', emoji: '🌙' },
];

export function ShimmerThemeDemo() {
  const { colors, scheme, mode, setMode } = useTheme();
  const [initialMode] = useState<ThemeMode>(mode);

  // Demo chrome: put the app back on the user's theme when the demo closes.
  useEffect(() => () => setMode(initialMode), [initialMode, setMode]);

  const bone = [styles.bone, { backgroundColor: colors.surfacePressed }];

  return (
    <DemoStage>
      <ShimmerProvider duration={1600} gradientConfig={GRADIENTS[scheme]}>
        <Showcase below={<VariantBar value={scheme} options={OPTIONS} onChange={setMode} />}>
          {[0, 1, 2, 3].map((row) => (
            <View key={row} style={[styles.row, row > 0 && styles.rowGap]}>
              <Shimmer style={[...bone, styles.avatar]} />
              <View style={styles.text}>
                <Shimmer style={[...bone, styles.title]} />
                <Shimmer style={[...bone, styles.subtitle]} />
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
  avatar: { width: 44, height: 44, borderRadius: 22 },
  title: { width: '70%', height: 14 },
  subtitle: { width: '45%', height: 12 },
});
