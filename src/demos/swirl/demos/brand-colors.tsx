/**
 * Swirl · Brand colors
 *
 * Instead of a palette name, `palette` takes three hex strings: the primary paint, the
 * secondary paint and the dark base the two swirl over. Keep the third color dark (it
 * fills the gaps) and the first two saturated, and any brand reads as a swirl. With text
 * on top, keep the paints mid-tone too: a pale one washes out white text.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SwirlBackground } from 'react-native-swirl';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';

// Mid-tone secondaries: a near-white paint would swallow the white text on top.
const BRANDS = {
  matcha: ['#8CC63F', '#2F7A4A', '#0E1A0B'],
  berry: ['#FF4F8B', '#8E2A7A', '#1F0812'],
  ocean: ['#3478F6', '#16A3B8', '#06102A'],
  citrus: ['#FF8A00', '#D9412B', '#220E00'],
} satisfies Record<string, [string, string, string]>;

type Brand = keyof typeof BRANDS;

const OPTIONS = [
  { value: 'matcha', label: 'Matcha', emoji: '🍵' },
  { value: 'berry', label: 'Berry', emoji: '🍓' },
  { value: 'ocean', label: 'Ocean', emoji: '🌊' },
  { value: 'citrus', label: 'Citrus', emoji: '🍊' },
] as const satisfies readonly { value: Brand; label: string; emoji: string }[];

export function BrandColorsDemo() {
  const [brand, setBrand] = useState<Brand>('matcha');
  const [, , base] = BRANDS[brand];

  return (
    <DemoStage>
      <SwirlBackground palette={BRANDS[brand]} style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.title}>Plentea Matcha</Text>
          <Text style={styles.body}>Members get a second cup free all week</Text>
          <View style={styles.button}>
            <Text style={[styles.buttonLabel, { color: base }]}>Claim offer</Text>
          </View>
        </View>
      </SwirlBackground>
      <VariantBar value={brand} options={OPTIONS} onChange={setBrand} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 340,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  content: { flex: 1, justifyContent: 'flex-end', padding: 24, gap: 6 },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 12,
  },
  body: {
    color: '#FFFFFF',
    fontSize: 16,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 10,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  buttonLabel: { fontSize: 16, fontWeight: '700' },
});
