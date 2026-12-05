/**
 * Shader Orbs · Shader orb
 *
 * `<ShaderOrb orb={orb01} />` draws one of the library's 33 ray-marched orbs on the GPU
 * through WebGPU. The area around the sphere is transparent, so it glows over whatever is
 * behind it; dark backgrounds show it best, so it sits on a dark card here. The first
 * frame appears once the shader compiles: a placeholder shows until `onReady`.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb01 } from 'react-native-shader-orbs';

import { DemoStage } from '@/demos/_shared/stage';

const SIZE = 280;

export function OrbDemo() {
  const [ready, setReady] = useState(false);

  return (
    <DemoStage>
      <View style={styles.card}>
        <View style={styles.orb}>
          {!ready ? <ActivityIndicator color="#8A8AA0" style={StyleSheet.absoluteFill} /> : null}
          <ShaderOrb orb={orb01} size={SIZE} onReady={() => setReady(true)} />
        </View>
        <Text style={styles.title}>Hi Sam, I’m here</Text>
        <Text style={styles.body}>Ask me to plan Friday night</Text>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 32,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  orb: { width: SIZE, height: SIZE, marginBottom: 12 },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  body: { color: 'rgba(255,255,255,0.6)', fontSize: 15 },
});
