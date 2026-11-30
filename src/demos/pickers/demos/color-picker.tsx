/**
 * Pickers · Color picker
 *
 * `ColorPicker` picks a color as a hex string in three layouts: `display="tabs"` is iOS's
 * Grid, Spectrum and Sliders tabs, `"swatches"` is Google's circles with a Custom button,
 * and `"spectrum"` is a browser's saturation square with a hue slider and hex field.
 * Here the picked color tints a memory album cover.
 *
 * The hex field opens the keyboard: the scrolling stage (`DemoStage avoidKeyboard scroll`,
 * react-native-keyboard-controller) keeps it in view, and a tap outside closes it.
 */
import { ColorPicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, Text as RNText, View } from 'react-native';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';
import { Card } from '@/design-system';

type Display = 'tabs' | 'swatches' | 'spectrum';

const OPTIONS = [
  { value: 'tabs', label: 'Tabs' },
  { value: 'swatches', label: 'Swatches' },
  { value: 'spectrum', label: 'Spectrum' },
] as const satisfies readonly { value: Display; label: string }[];

export function ColorPickerDemo() {
  const [display, setDisplay] = useState<Display>('tabs');
  const [color, setColor] = useState('#34C759');

  return (
    // No footer: a footer rides on the keyboard and would cover the hex field.
    <DemoStage avoidKeyboard align="top" scroll>
      <View style={[styles.cover, { backgroundColor: color }]}>
        <RNText style={styles.coverEmoji}>🍵</RNText>
        <RNText style={styles.coverTitle}>Matcha summer</RNText>
        <RNText style={styles.coverHex}>{color.toUpperCase()}</RNText>
      </View>
      <Card>
        <ColorPicker value={color} onChange={setColor} display={display} />
      </Card>
      <VariantBar value={display} options={OPTIONS} onChange={setDisplay} />
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  cover: {
    height: 120,
    borderRadius: 22,
    borderCurve: 'continuous',
    padding: 16,
    justifyContent: 'flex-end',
  },
  coverEmoji: { position: 'absolute', top: 14, right: 16, fontSize: 36 },
  coverTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  coverHex: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600', marginTop: 2 },
});
