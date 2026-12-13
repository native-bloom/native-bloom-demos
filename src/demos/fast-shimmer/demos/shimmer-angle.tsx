/**
 * Fast Shimmer · Shimmer angle
 *
 * The band is a linear gradient across each shimmer's own box, from `gradientStart` to
 * `gradientEnd` (0–1 coordinates; the default runs left to right through the middle,
 * `{ x: 0, y: 0.5 }` → `{ x: 1, y: 0.5 }`). Pointing the end a little down tilts it into
 * a diagonal sheen. The colors are spread evenly, so more transparent stops around the
 * white one make the band narrower.
 *
 * The band's box slides across with hard sides: a tilted gradient must stay transparent
 * at the box's left and right edges or those edges show as straight cuts. Keep the tilt
 * gentle and pad the band with transparent stops (1.3.5; a corner-to-corner gradient with
 * three stops shows them).
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useTheme } from '@/design-system';

type Angle = 'straight' | 'diagonal' | 'narrow';

const OPTIONS: { value: Angle; label: string; emoji: string }[] = [
  { value: 'straight', label: 'Straight', emoji: '➡️' },
  { value: 'diagonal', label: 'Diagonal', emoji: '↘️' },
  { value: 'narrow', label: 'Narrow', emoji: '🪡' },
];

function bandFor(angle: Angle, light: string) {
  const clear = 'transparent';
  switch (angle) {
    case 'straight':
      return { colors: [clear, light, clear] };
    case 'diagonal':
      // A gentle slant, with transparent stops covering the box's left and right edges.
      return {
        colors: [clear, clear, light, clear, clear],
        start: { x: 0, y: 0 },
        end: { x: 1, y: 0.25 },
      };
    case 'narrow':
      return { colors: [clear, clear, clear, light, clear, clear, clear] };
  }
}

export function ShimmerAngleDemo() {
  const { colors, scheme } = useTheme();
  const [angle, setAngle] = useState<Angle>('diagonal');
  const band = bandFor(angle, scheme === 'dark' ? '#FFFFFF33' : '#FFFFFFFF');

  return (
    <DemoStage>
      <ShimmerProvider duration={1800}>
        <Showcase below={<VariantBar value={angle} options={OPTIONS} onChange={setAngle} />}>
          {[styles.picture, styles.line, styles.lineShort].map((shape, index) => (
            <Shimmer
              key={index}
              style={[styles.bone, shape, { backgroundColor: colors.surfacePressed }]}
              linearGradients={band.colors}
              gradientStart={band.start}
              gradientEnd={band.end}
            />
          ))}
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 8 },
  picture: { height: 190, borderRadius: 16 },
  line: { height: 16, marginTop: 16 },
  lineShort: { width: '65%', height: 16, marginTop: 10 },
});
