/**
 * Swirl · Palette cycle
 *
 * `params={{ paletteCycle: true }}` makes the swirl drift from palette to palette on its
 * own, holding each one for a moment and blending to the next. `palettes` sets the list
 * (built from `PALETTES` here, or `palette('#…', '#…', '#…')` for your own) and
 * `cycleSeconds` how long each one lasts. The blend runs on the UI thread with the rest
 * of the shader, so React never re-renders.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { PALETTES, SwirlBackground, type Palette } from 'react-native-swirl';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

const CYCLES = {
  warm: [PALETTES.sunset, PALETTES.classic, PALETTES.purple],
  cool: [PALETTES.ice, PALETTES.ocean, PALETTES.green],
} satisfies Record<string, Palette[]>;

type Cycle = keyof typeof CYCLES;

const OPTIONS = [
  { value: 'warm', label: 'Warm', emoji: '🌅' },
  { value: 'cool', label: 'Cool', emoji: '🧊' },
] as const satisfies readonly { value: Cycle; label: string; emoji: string }[];

export function PaletteCycleDemo() {
  const [cycle, setCycle] = useState<Cycle>('warm');

  return (
    <DemoStage>
      <SwirlBackground
        style={styles.card}
        params={{ paletteCycle: true, palettes: CYCLES[cycle], cycleSeconds: 3 }}
      />
      <VariantBar value={cycle} options={OPTIONS} onChange={setCycle} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 380,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
});
