/**
 * Fast Shimmer · Shine button
 *
 * A shimmer doesn't have to mean loading: a narrow diagonal glint passing over a button
 * draws the eye to it. The `Shimmer` sits in an absolutely positioned layer under the
 * label, clipped by the button's rounded corners (`overflow: 'hidden'`), with
 * `pointerEvents="none"` so it never takes the press. Each sweep crosses the whole screen
 * width, so a glint over a small button leaves a natural pause between passes.
 *
 * On the dark theme the button is white, so the glint turns into a soft dark band.
 */
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';
import { Easing } from 'react-native-reanimated';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useTheme } from '@/design-system';

// A narrow, slightly tilted glint: transparent everywhere but the middle of the band.
const CLEAR = 'transparent';

export function ShineButtonDemo() {
  const { colors, scheme } = useTheme();
  const [joined, setJoined] = useState(false);
  const glint = scheme === 'dark' ? '#0B0B0D33' : '#FFFFFF73';

  return (
    <DemoStage>
      <ShimmerProvider duration={2600}>
        <Showcase>
          <Text style={styles.emoji}>🌟</Text>
          <Label variant="title" align="center">
            Bond Plus
          </Label>
          <Label color="textSecondary" align="center" style={styles.pitch}>
            Unlimited memories, yearly recaps and early access to new features
          </Label>
          <Pressable
            onPress={() => setJoined((j) => !j)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.inverse, opacity: pressed ? 0.85 : 1 },
            ]}>
            {joined ? null : (
              <View style={StyleSheet.absoluteFill} pointerEvents="none">
                <Shimmer
                  easing={Easing.inOut(Easing.quad)}
                  linearGradients={[CLEAR, CLEAR, CLEAR, glint, CLEAR, CLEAR, CLEAR]}
                  gradientStart={{ x: 0, y: 0 }}
                  gradientEnd={{ x: 1, y: 0.25 }}
                />
              </View>
            )}
            <Text style={[styles.buttonLabel, { color: colors.onInverse }]}>
              {joined ? 'You’re on Bond Plus ✓' : 'Try Bond Plus free'}
            </Text>
          </Pressable>
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  emoji: { fontSize: 44, textAlign: 'center' },
  pitch: { marginTop: 6, marginBottom: 20 },
  button: {
    height: 54,
    borderRadius: 27,
    borderCurve: 'continuous',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: { fontSize: 17, fontWeight: '600' },
});
