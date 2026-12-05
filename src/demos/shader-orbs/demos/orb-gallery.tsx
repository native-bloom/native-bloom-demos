/**
 * Shader Orbs · Orb gallery
 *
 * All 33 orbs, six to a page, in a horizontal pager with dots. `orbs` exports every orb
 * definition (`orb01` … `orb33`), each with its own shader, parameters and colors.
 *
 * Ray-marched shaders cost GPU time per pixel, so the gallery keeps the work bounded:
 * - Only the page on screen and its two neighbours mount orbs; the rest show placeholders.
 * - The page on screen draws at full resolution (`quality="high"`) capped at 30 fps.
 *   Lower qualities draw at a fraction of the screen's pixels and upscale, which looks
 *   pixelated on detailed orbs.
 * - Neighbour pages redraw twice a second (`maxFps={2}`), so a swipe never reveals blanks.
 * The GPU device and compiled shaders are shared, so orbs you've seen start faster.
 *
 * A few orbs are pixel art on purpose (ORB-14, 23, 24, 27, 28, 29): their look is the
 * shader, not the resolution.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build). The
 * screen turns off the iOS 26 full-width back swipe (see the library's Provider) so the
 * pager's horizontal swipes aren't taken as a swipe back.
 */
import { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { ShaderOrb, orbs } from 'react-native-shader-orbs';

import { DemoStage } from '@/demos/_shared/stage';

const NAMES = [
  'Cut glass',
  'Scrollwork',
  'Light belt',
  'Voxel shell',
  'Lens rings',
  'Lattices',
  'Twist wave',
  'Pearl',
  'Torn rings',
  'Knitted light',
  'Orbital',
  'Toy bricks',
  'Plasma',
  'Pixel dome',
  'Particle web',
  'Caustics',
  'Storm',
  'Crystal',
  'Beads',
  'Water film',
  'Cloud',
  'Field lines',
  'ASCII',
  'Voxel Earth',
  'Folds',
  'Threads',
  'Radar',
  'Bit sphere',
  'LED wall',
  'Meadow',
  'Godrays',
  'Galaxy',
  'Thermal',
];

const PER_PAGE = 6;
const PAGES = Array.from({ length: Math.ceil(orbs.length / PER_PAGE) }, (_, page) =>
  orbs.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE).map((orb, i) => ({
    orb,
    number: page * PER_PAGE + i + 1,
  })),
);

const GAP = 12;
const PAD = 16;

export function OrbGalleryDemo() {
  const { width } = useWindowDimensions();
  const pager = useRef<ScrollView>(null);
  const [page, setPage] = useState(0);
  // The card spans the screen minus the 16 pt gutters; two columns inside its padding.
  const pageWidth = width - 32;
  const size = Math.floor((pageWidth - PAD * 2 - GAP) / 2);

  function onScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    setPage(Math.round(event.nativeEvent.contentOffset.x / pageWidth));
  }

  return (
    <DemoStage>
      <View style={styles.card}>
        <ScrollView
          ref={pager}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}>
          {PAGES.map((cells, index) => {
            const distance = Math.abs(index - page);
            return (
              <View key={index} style={[styles.page, { width: pageWidth }]}>
                {cells.map(({ orb, number }) => (
                  <View key={orb.slug} style={styles.cell}>
                    {distance <= 1 ? (
                      <ShaderOrb
                        orb={orb}
                        size={size}
                        quality="high"
                        maxFps={distance === 0 ? 30 : 2}
                      />
                    ) : (
                      <View style={[styles.placeholder, { width: size, height: size }]} />
                    )}
                    <Text style={styles.name}>
                      {String(number).padStart(2, '0')} · {NAMES[number - 1]}
                    </Text>
                  </View>
                ))}
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.dots}>
          {PAGES.map((_, index) => (
            <Pressable
              key={index}
              hitSlop={8}
              accessibilityLabel={`Page ${index + 1}`}
              onPress={() => {
                pager.current?.scrollTo({ x: index * pageWidth, animated: true });
                setPage(index);
              }}
              style={[styles.dot, index === page && styles.dotOn]}
            />
          ))}
        </View>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: PAD,
    gap: 12,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
    overflow: 'hidden',
  },
  page: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    gap: GAP,
    paddingHorizontal: PAD,
  },
  cell: { alignItems: 'center', gap: 2 },
  placeholder: { borderRadius: 999, backgroundColor: '#121218' },
  name: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '600' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.25)' },
  dotOn: { width: 20, backgroundColor: '#FFFFFF' },
});
