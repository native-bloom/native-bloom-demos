/**
 * Shader Orbs · Orb colors
 *
 * `colors` sets an orb's colors by key; each orb lists its own (`orb13.colors` has
 * `inner`, `arc` and `tint`). Like every value, colors glide to the new ones instead of
 * snapping. Here the plasma globe takes on a few brand palettes.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ShaderOrb, orb13 } from 'react-native-shader-orbs';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

type Look = 'plasma' | 'matcha' | 'berry' | 'ocean';

const OPTIONS = [
  { value: 'plasma', label: 'Default' },
  { value: 'matcha', label: 'Matcha' },
  { value: 'berry', label: 'Berry' },
  { value: 'ocean', label: 'Ocean' },
] as const satisfies readonly { value: Look; label: string }[];

const COLORS: Record<Look, Record<string, string>> = {
  plasma: { inner: '#ff70d8', arc: '#5a5cff' },
  matcha: { inner: '#b6f36b', arc: '#2f9e4f' },
  berry: { inner: '#ff4f8b', arc: '#a32cff' },
  ocean: { inner: '#5de0ff', arc: '#1f5bff' },
};

export function OrbColorsDemo() {
  const [look, setLook] = useState<Look>('matcha');

  return (
    <DemoStage>
      <View style={styles.card}>
        <ShaderOrb orb={orb13} colors={COLORS[look]} size={300} />
      </View>
      <VariantBar value={look} options={OPTIONS} onChange={setLook} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: 24,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
});
