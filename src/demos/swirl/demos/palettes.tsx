/**
 * Swirl · Swirl palettes
 *
 * `palette` takes one of the eight built-in names: `classic`, `green`, `purple`, `ice`,
 * `sunset`, `mono`, `synth` and `ocean`. Each is three colors (primary, secondary and the
 * dark base). Switching the name changes the shader's color uniforms in place; the paint
 * keeps flowing without a restart.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SwirlBackground, type PaletteName } from 'react-native-swirl';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

const OPTIONS = [
  { value: 'classic', label: 'Classic' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'sunset', label: 'Sunset' },
  { value: 'synth', label: 'Synth' },
  { value: 'green', label: 'Green' },
] as const satisfies readonly { value: PaletteName; label: string }[];

export function PalettesDemo() {
  const [palette, setPalette] = useState<PaletteName>('classic');

  return (
    <DemoStage>
      <SwirlBackground palette={palette} style={styles.card} />
      <VariantBar value={palette} options={OPTIONS} onChange={setPalette} />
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
