/**
 * Shader Orbs · Live parameters
 *
 * Every orb exposes its parameters on its definition (`orb01.params`: key, label, default,
 * min, max) and takes overrides through `params`, clamped to each range. For sliders, the
 * library recommends `live` over props: the orb reads a long-lived object every frame, the
 * slider mutates it, and React never re-renders while you drag. Values still glide to
 * their targets, and `speed` and `spin` are rates, so changing them never makes the
 * animation jump.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build). Extra
 * package: @react-native-community/slider.
 */
import Slider from '@react-native-community/slider';
import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb01, type OrbValues } from 'react-native-shader-orbs';

import { DemoStage } from '@/demos/_shared/stage';

const CONTROLS = [
  { key: 'speed', label: 'Flow', min: 0.1, max: 3, initial: 0.5 },
  { key: 'turb', label: 'Turbulence', min: 0.05, max: 1.2, initial: 0.3 },
  { key: 'spin', label: 'Spin', min: 0, max: 2, initial: 0.25 },
] as const;

export function LiveParamsDemo() {
  const values = useRef<OrbValues>({
    params: Object.fromEntries(CONTROLS.map((c) => [c.key, c.initial])),
  });

  return (
    <DemoStage>
      <View style={styles.card}>
        <ShaderOrb orb={orb01} size={260} live={() => values.current} />
        <View style={styles.controls}>
          {CONTROLS.map((control) => (
            <View key={control.key} style={styles.control}>
              <Text style={styles.label}>{control.label}</Text>
              <Slider
                style={styles.slider}
                minimumValue={control.min}
                maximumValue={control.max}
                value={control.initial}
                minimumTrackTintColor="#FFFFFF"
                maximumTrackTintColor="rgba(255,255,255,0.2)"
                thumbTintColor="#FFFFFF"
                // Mutate the live object: no state, no re-render.
                onValueChange={(v) => {
                  values.current.params![control.key] = v;
                }}
              />
            </View>
          ))}
        </View>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 8,
    padding: 20,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  controls: { alignSelf: 'stretch', gap: 4 },
  control: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { width: 90, color: 'rgba(255,255,255,0.75)', fontSize: 14, fontWeight: '600' },
  slider: { flex: 1, height: 36 },
});
