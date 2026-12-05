/**
 * Shader Orbs · Moods
 *
 * `state` is the orb's mood: `idle`, `thinking` or `speaking`. Each orb has a preset of
 * parameters (and sometimes colors) per mood, and changing `state` eases every value
 * toward the new preset on a spring, without re-mounting, so the orb never jumps.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb05, type OrbState } from 'react-native-shader-orbs';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

const OPTIONS = [
  { value: 'idle', label: 'Idle', emoji: '😌' },
  { value: 'thinking', label: 'Thinking', emoji: '🤔' },
  { value: 'speaking', label: 'Speaking', emoji: '🗣️' },
] as const satisfies readonly { value: OrbState; label: string; emoji: string }[];

const CAPTIONS: Record<OrbState, string> = {
  idle: 'Waiting for you',
  thinking: 'Finding a café for Friday…',
  speaking: 'Plentea Matcha has a table at 7',
};

export function MoodsDemo() {
  const [state, setState] = useState<OrbState>('idle');

  return (
    <DemoStage>
      <View style={styles.card}>
        <ShaderOrb orb={orb05} state={state} size={280} />
        <Text style={styles.caption}>{CAPTIONS[state]}</Text>
      </View>
      <VariantBar value={state} options={OPTIONS} onChange={setState} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 28,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  caption: { color: 'rgba(255,255,255,0.75)', fontSize: 16, fontWeight: '500' },
});
