/**
 * Swirl · Membership card
 *
 * A member card made of a `SwirlBackground` with the `rainbowFoil` preset on a dark
 * palette. One pan drives two things from the same shared values: the card's 3D
 * rotation (`perspective`, `rotateX`, `rotateY`) and the swirl's `tilt`, so the foil's
 * light band slides across the card as it turns. Letting go springs both back to flat.
 *
 * The card's text and chip are plain views in the swirl's `children`. The perks below are
 * screen content.
 *
 * iOS: keep the rotated view inside a parent with `overflow: 'hidden'` (padded for the
 * tilt). Without it, the half of the card that turns away is depth-tested against the flat
 * views around it and disappears behind them. Don't put a shadow on the rotated view.
 *
 * Extra package: react-native-gesture-handler. The screen turns off the iOS 26
 * full-width back swipe (see the library's Provider) so horizontal drags reach the pan.
 */
import { StyleSheet, Text as RNText, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { SwirlBackground } from 'react-native-swirl';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, IconTile, Text } from '@/design-system';

const PERKS = [
  { emoji: '🍵', color: '#EAF7EE', title: 'Second cup free', body: 'At Plentea Matcha, all week' },
  {
    emoji: '🎟️',
    color: '#E8F0FF',
    title: 'Early access',
    body: 'Join meetups before they fill up',
  },
  { emoji: '✨', color: '#FFF1DB', title: 'Plus badge', body: 'Shown on your profile' },
];

const clamp = (v: number) => {
  'worklet';
  return Math.max(-1, Math.min(1, v));
};

export function HoloCardDemo() {
  const tiltX = useSharedValue(0);
  const tiltY = useSharedValue(0);
  const tilt = useSharedValue({ x: 0, y: 0 });

  useAnimatedReaction(
    () => ({ x: tiltX.get(), y: tiltY.get() }),
    (next) => tilt.set(next),
  );

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      tiltX.set(clamp(e.translationX / 120));
      tiltY.set(clamp(e.translationY / 120));
    })
    .onFinalize(() => {
      tiltX.set(withSpring(0, { damping: 12 }));
      tiltY.set(withSpring(0, { damping: 12 }));
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 800 },
      { rotateY: `${tiltX.get() * 16}deg` },
      { rotateX: `${-tiltY.get() * 16}deg` },
    ],
  }));

  return (
    <DemoStage align="top">
      {/* Clipping parent: iOS flattens the 3D card here, so the half that turns away
          isn't hidden behind the flat views around it. Padding leaves room for the tilt. */}
      <GestureDetector gesture={pan}>
        <View style={styles.tiltArea}>
          <Animated.View style={cardStyle}>
            <SwirlBackground
              preset="rainbowFoil"
              palette={['#7C5CFF', '#38BDF8', '#0B0820']}
              params={{ holo: 0.6 }}
              tilt={tilt}
              style={styles.card}>
              <View style={styles.cardTop}>
                <RNText style={styles.plus}>PLUS</RNText>
                <View style={styles.chip} />
              </View>
              <View>
                <RNText style={styles.name}>Sam Lee</RNText>
                <RNText style={styles.since}>Member since 2024</RNText>
              </View>
            </SwirlBackground>
          </Animated.View>
        </View>
      </GestureDetector>

      <View style={styles.perks}>
        {PERKS.map((perk) => (
          <Card key={perk.title} style={styles.perk}>
            <IconTile emoji={perk.emoji} color={perk.color} />
            <View style={styles.perkText}>
              <Text variant="bodyStrong">{perk.title}</Text>
              <Text variant="label" color="textSecondary">
                {perk.body}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tiltArea: { overflow: 'hidden', padding: 16, margin: -16, marginTop: 0 },
  card: {
    aspectRatio: 1.586,
    borderRadius: 22,
    borderCurve: 'continuous',
    overflow: 'hidden',
    padding: 22,
    justifyContent: 'space-between',
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  plus: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', letterSpacing: 4 },
  chip: {
    width: 44,
    height: 32,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  name: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  since: { color: 'rgba(255,255,255,0.75)', fontSize: 14, marginTop: 2 },
  perks: { gap: 12, marginTop: 28 },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  perkText: { flex: 1, gap: 2 },
});
