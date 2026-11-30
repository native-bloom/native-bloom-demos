/**
 * Swirl · Swirl effects
 *
 * `preset` stacks a finish on top of the paint in the same shader pass: `pixel`
 * (chunky pixels), `fluted` (ribbed glass with chromatic aberration), `crt` (pixels,
 * scanlines and a vignette) and `holo` (cracked-ice foil). `clean` turns them all off.
 * The library also ships `pixelBlob`, `rainbowFoil`, `glitter` and `chaos`.
 *
 * `params` is applied after the preset, so you can tune one value without losing the
 * rest, e.g. `preset="pixel" params={{ pixel: 10 }}`.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SwirlBackground, type PresetName } from 'react-native-swirl';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

const OPTIONS = [
  { value: 'clean', label: 'Clean' },
  { value: 'pixel', label: 'Pixel' },
  { value: 'fluted', label: 'Fluted glass' },
  { value: 'crt', label: 'CRT' },
  { value: 'holo', label: 'Holo' },
] as const satisfies readonly { value: PresetName; label: string }[];

export function EffectsDemo() {
  const [preset, setPreset] = useState<PresetName>('fluted');

  return (
    <DemoStage>
      <SwirlBackground preset={preset} palette="synth" style={styles.card} />
      <VariantBar value={preset} options={OPTIONS} onChange={setPreset} />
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
