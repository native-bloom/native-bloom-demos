/**
 * Swirl · Swirl-filled text
 *
 * The library exports its shader: `getSwirlEffect()` returns the compiled Skia
 * `RuntimeEffect` (and `SWIRL_SKSL` is the source). Put it in a `<Shader>` inside any
 * Skia drawing and that drawing is painted with the swirl, here a big word in a
 * `<Text>`. You feed the uniforms yourself: `swirlUniforms()` below builds them from the
 * library's `DEFAULT_PARAMS`, the same way `SwirlBackground` does, with Skia's
 * `useClock` as the time. `vignette` is off so the letters stay bright to their edges.
 */
import {
  Canvas,
  Shader,
  Text as SkiaText,
  matchFont,
  useClock,
  type SkFont,
} from '@shopify/react-native-skia';
import { useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useDerivedValue } from 'react-native-reanimated';
import { DEFAULT_PARAMS, PALETTES, getSwirlEffect, type Palette, type PaletteName } from 'react-native-swirl';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';

const WORD = 'hello';
const HEIGHT = 200;

const OPTIONS = [
  { value: 'sunset', label: 'Sunset' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'synth', label: 'Synth' },
] as const satisfies readonly { value: PaletteName; label: string }[];

/** Every uniform the swirl shader declares, from the library's defaults. */
function swirlUniforms(seconds: number, width: number, height: number, colors: Palette) {
  'worklet';
  const p = DEFAULT_PARAMS;
  return {
    uRes: [width, height],
    uTime: seconds * p.speed,
    uC1: colors[0],
    uC2: colors[1],
    uC3: colors[2],
    uSpinSpeed: p.spinSpeed,
    uSpinAmount: p.spinAmount,
    uContrast: p.contrast,
    uScale: p.scale,
    uFlow: p.flow,
    uPixel: 0,
    uLighting: p.lighting,
    uWarp: p.warp,
    uFlute: 0,
    uFluteCount: p.fluteCount,
    uFluteAngle: 0,
    uAberr: 0,
    uBlob: 0,
    uBlobSize: p.blobSize,
    uBlobCell: p.blobCell,
    uPointer: [-9999, -9999],
    uHolo: 0,
    uHoloMode: 0,
    uHoloScale: p.holoScale,
    uTilt: [0, 0],
    uScan: 0,
    uGrain: p.grain,
    uVignette: 0,
  };
}

/** The largest bold system font at which the word fills ~90% of the width. */
function fitFont(width: number): SkFont {
  const family = Platform.select({ ios: 'Helvetica Neue', default: 'sans-serif' });
  const probe = matchFont({ fontFamily: family, fontSize: 100, fontWeight: 'bold' });
  const size = Math.min(140, ((width * 0.9) / probe.measureText(WORD).width) * 100);
  return matchFont({ fontFamily: family, fontSize: size, fontWeight: 'bold' });
}

export function SwirlTextDemo() {
  const [palette, setPalette] = useState<PaletteName>('sunset');
  const [width, setWidth] = useState(0);
  const effect = useMemo(() => getSwirlEffect(), []);
  const font = useMemo(() => (width > 0 ? fitFont(width) : null), [width]);
  const clock = useClock();
  const colors = PALETTES[palette];

  const uniforms = useDerivedValue(() =>
    swirlUniforms(clock.get() / 1000, width, HEIGHT, colors),
  );

  const metrics = font?.measureText(WORD);

  return (
    <DemoStage>
      <Showcase below={<VariantBar value={palette} options={OPTIONS} onChange={setPalette} />}>
        <View style={styles.box} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
          {font && metrics ? (
            <Canvas style={styles.canvas}>
              <SkiaText
                font={font}
                text={WORD}
                x={(width - metrics.width) / 2}
                y={HEIGHT / 2 + metrics.height / 2}>
                <Shader source={effect} uniforms={uniforms} />
              </SkiaText>
            </Canvas>
          ) : null}
        </View>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  box: { height: HEIGHT },
  canvas: { flex: 1 },
});
