/**
 * Shader Orbs · Pick your assistant
 *
 * An onboarding step where the user picks how their assistant looks. Each persona is a
 * different orb (`orb21`, `orb16`, `orb13`, `orb32`) with colors of its own. Switching
 * `orb` swaps the shader; the orb fades in with `onReady` once the new shader's first
 * frame is on screen, so there's no blank flash. Personas are shown `thinking` so they
 * look alive while you choose.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build). The fade
 * uses Reanimated, already a peer of react-native-webgpu.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import {
  ShaderOrb,
  orb13,
  orb16,
  orb21,
  orb32,
  type OrbDefinition,
} from 'react-native-shader-orbs';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';
import { Button } from '@/design-system';

type Persona = 'sunny' | 'wave' | 'spark' | 'nova';

const PERSONAS: Record<
  Persona,
  { orb: OrbDefinition; name: string; line: string; colors?: Record<string, string> }
> = {
  sunny: {
    orb: orb21,
    name: 'Sunny',
    line: 'Warm, calm and a little chatty',
    colors: { light: '#ffd27a', shadow: '#e8573c' },
  },
  wave: { orb: orb16, name: 'Wave', line: 'Easygoing, like a day at the beach' },
  spark: {
    orb: orb13,
    name: 'Spark',
    line: 'Quick ideas, lots of energy',
    colors: { inner: '#ffb347', arc: '#ff4f8b' },
  },
  nova: { orb: orb32, name: 'Nova', line: 'Thoughtful, sees the big picture' },
};

const OPTIONS = [
  { value: 'sunny', label: 'Sunny' },
  { value: 'wave', label: 'Wave' },
  { value: 'spark', label: 'Spark' },
  { value: 'nova', label: 'Nova' },
] as const satisfies readonly { value: Persona; label: string }[];

export function AssistantPickerDemo() {
  const [persona, setPersona] = useState<Persona>('sunny');
  const opacity = useSharedValue(0);
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  const { orb, name, line, colors } = PERSONAS[persona];

  return (
    <DemoStage footer={<Button label={`Choose ${name}`} fullWidth onPress={() => {}} />}>
      <View style={styles.card}>
        <Animated.View style={[styles.orb, fade]}>
          <ShaderOrb
            key={persona}
            orb={orb}
            colors={colors}
            state="thinking"
            size={260}
            onReady={() => opacity.set(withTiming(1, { duration: 350 }))}
          />
        </Animated.View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.line}>{line}</Text>
      </View>
      <VariantBar
        value={persona}
        options={OPTIONS}
        onChange={(next) => {
          opacity.set(0);
          setPersona(next);
        }}
      />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 4,
    paddingVertical: 28,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  orb: { width: 260, height: 260, marginBottom: 12 },
  name: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', letterSpacing: -0.4 },
  line: { color: 'rgba(255,255,255,0.65)', fontSize: 15 },
});
