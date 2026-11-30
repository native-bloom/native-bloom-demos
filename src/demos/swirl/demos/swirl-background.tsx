/**
 * Swirl · Swirl background
 *
 * `<SwirlBackground />` with no props: the classic red, blue and teal paint swirling
 * slowly. It's a plain `View` with a Skia canvas filling it, so give it a size through
 * `style` (here the card's height and corner radius, with `overflow: 'hidden'`) and put
 * your content in `children`; it renders on top of the paint.
 */
import { StyleSheet, Text, View } from 'react-native';
import { SwirlBackground } from 'react-native-swirl';

import { DemoStage } from '@/demos/_shared/stage';

export function SwirlBackgroundDemo() {
  return (
    <DemoStage>
      <SwirlBackground style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.kicker}>Tonight · 7 pm</Text>
          <Text style={styles.title}>Matcha meetup</Text>
          <Text style={styles.body}>Sam, Alex and 4 others are going</Text>
        </View>
      </SwirlBackground>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 320,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  content: { flex: 1, justifyContent: 'flex-end', padding: 24, gap: 4 },
  kicker: { color: 'rgba(255,255,255,0.75)', fontSize: 14, fontWeight: '600' },
  title: { color: '#FFFFFF', fontSize: 32, fontWeight: '800', letterSpacing: -0.6 },
  body: { color: 'rgba(255,255,255,0.85)', fontSize: 16 },
});
