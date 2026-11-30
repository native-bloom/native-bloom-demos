/**
 * Swirl · Holographic foil
 *
 * Three foil presets over the swirl: `rainbowFoil` (smooth rainbow bands), `glitter`
 * (sparkling flakes) and `holo` (cracked-ice facets). The foil's light band moves with
 * `tilt`, a shared value from -1 to 1 on each axis. Here a pan sets it from the drag
 * distance and springs it back when the finger lifts; `holoAutoTilt` (on by default)
 * keeps a slow sway going on top so the foil is never still.
 *
 * On a phone you can pass `params={{ useGyro: true }}` to tilt with the device instead;
 * the simulator has no gyroscope, so this demo uses touch.
 *
 * Extra package: react-native-gesture-handler. The screen turns off the iOS 26
 * full-width back swipe (see the library's Provider) so horizontal drags reach the pan.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useAnimatedReaction, useSharedValue, withSpring } from 'react-native-reanimated';
import { SwirlBackground, type PresetName } from 'react-native-swirl';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

const OPTIONS = [
  { value: 'rainbowFoil', label: 'Rainbow foil', emoji: '🌈' },
  { value: 'glitter', label: 'Glitter', emoji: '✨' },
  { value: 'holo', label: 'Cracked ice', emoji: '🧊' },
] as const satisfies readonly { value: PresetName; label: string; emoji: string }[];

type Foil = (typeof OPTIONS)[number]['value'];

const clamp = (v: number) => {
  'worklet';
  return Math.max(-1, Math.min(1, v));
};

export function HoloFoilDemo() {
  const [foil, setFoil] = useState<Foil>('rainbowFoil');
  const tiltX = useSharedValue(0);
  const tiltY = useSharedValue(0);
  const tilt = useSharedValue({ x: 0, y: 0 });

  // Two numbers spring independently; the swirl reads them as one { x, y }.
  useAnimatedReaction(
    () => ({ x: tiltX.get(), y: tiltY.get() }),
    (next) => tilt.set(next),
  );

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      tiltX.set(clamp(e.translationX / 140));
      tiltY.set(clamp(e.translationY / 140));
    })
    .onFinalize(() => {
      tiltX.set(withSpring(0));
      tiltY.set(withSpring(0));
    });

  return (
    <DemoStage>
      <GestureDetector gesture={pan}>
        <SwirlBackground preset={foil} palette="ice" tilt={tilt} style={styles.card} />
      </GestureDetector>
      <VariantBar value={foil} options={OPTIONS} onChange={setFoil} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 400,
    width: 300,
    alignSelf: 'center',
    borderRadius: 24,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
});
