/**
 * Shader Orbs · Touch
 *
 * With `interactive`, a tap sends a pulse through the orb, and holding makes it swell,
 * speed up and take on its `speaking` look until you let go. `pressScale` sets how far it
 * grows under your finger (`1` turns that off). The orb listens to raw touches, so a
 * parent ScrollView can still take over a drag.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb16 } from 'react-native-shader-orbs';

import { DemoStage } from '@/demos/_shared/stage';

export function TouchDemo() {
  return (
    <DemoStage>
      <View style={styles.card}>
        <ShaderOrb orb={orb16} size={290} interactive pressScale={1.12} />
        <Text style={styles.hint}>Tap it, or press and hold</Text>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 16,
    paddingVertical: 28,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  hint: { color: 'rgba(255,255,255,0.6)', fontSize: 15 },
});
