/**
 * Fast Shimmer · Shimmering text
 *
 * The "thinking" label AI features use: a shine runs through the letters. `MaskedView`
 * cuts a view to the shape of its `maskElement` (only the mask's alpha matters), so the
 * mask is the text and the content is a grey view with a `Shimmer` sweeping across it.
 * The band is the text color at full strength, so the letters light up as it passes.
 *
 * Extra package: @react-native-masked-view/masked-view. Give the masked view an explicit
 * height; its content fills it.
 */
import MaskedView from '@react-native-masked-view/masked-view';
import { StyleSheet, Text, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useTheme } from '@/design-system';

export function ShimmerTextDemo() {
  const { scheme } = useTheme();
  const base = scheme === 'dark' ? '#5E5E66' : '#B4B4BB';
  const shine = scheme === 'dark' ? '#FFFFFFFF' : '#0B0B0DFF';

  return (
    <DemoStage>
      <ShimmerProvider duration={1800}>
        <Showcase>
          <View style={styles.row}>
            <Text style={styles.sparkle}>✨</Text>
            <Label variant="label" color="textSecondary">
              Bond recap
            </Label>
          </View>
          <MaskedView
            style={styles.masked}
            maskElement={
              <View style={styles.maskFill}>
                <Text style={styles.label}>Writing your recap…</Text>
              </View>
            }>
            <View style={[styles.fill, { backgroundColor: base }]}>
              <Shimmer linearGradients={['transparent', shine, 'transparent']} />
            </View>
          </MaskedView>
          <Label variant="label" color="textTertiary">
            From 12 memories with Sam and Alex this week
          </Label>
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sparkle: { fontSize: 16 },
  masked: { height: 40, marginTop: 10, marginBottom: 6 },
  maskFill: { flex: 1, justifyContent: 'center', backgroundColor: 'transparent' },
  label: { fontSize: 26, fontWeight: '700', letterSpacing: -0.4, color: '#000' },
  fill: { flex: 1 },
});
