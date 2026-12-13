/**
 * Fast Shimmer · Shimmer easing
 *
 * `Shimmer easing` takes any Reanimated easing function and bends the sweep: `linear` (the
 * default) moves at one pace, `ease` starts and ends gently, `cubic` holds back and then
 * rushes across. All three share one `ShimmerProvider`, so they start together and the
 * difference is easy to see.
 */
import { StyleSheet, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';
import { Easing, type EasingFunction } from 'react-native-reanimated';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text, useTheme } from '@/design-system';

const EASINGS: { label: string; easing: EasingFunction }[] = [
  { label: 'Linear', easing: Easing.linear },
  { label: 'Ease', easing: Easing.ease },
  { label: 'Cubic', easing: Easing.cubic },
];

export function ShimmerEasingDemo() {
  const { colors, scheme } = useTheme();
  const band = scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF';

  return (
    <DemoStage>
      <ShimmerProvider duration={2000}>
        <Showcase>
          {EASINGS.map(({ label, easing }, index) => (
            <View key={label} style={[styles.item, index > 0 && styles.itemGap]}>
              <Text variant="label" color="textSecondary">
                {label}
              </Text>
              <Shimmer
                easing={easing}
                style={[styles.bar, { backgroundColor: colors.surfacePressed }]}
                linearGradients={['transparent', band, 'transparent']}
              />
            </View>
          ))}
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  item: { gap: 8 },
  itemGap: { marginTop: 18 },
  bar: { height: 44, borderRadius: 12, overflow: 'hidden' },
});
