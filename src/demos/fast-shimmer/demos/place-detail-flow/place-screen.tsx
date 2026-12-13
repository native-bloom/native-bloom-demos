import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Shimmer } from 'react-native-fast-shimmer';
import Animated, { FadeIn } from 'react-native-reanimated';

import { places } from '@/demos/_shared/fixtures';
import { Picture } from '@/demos/_shared/picture';
import { DemoStage } from '@/demos/_shared/stage';
import { Button, Screen, Text, spacing, useTheme } from '@/design-system';
import { PLACE_DETAILS } from './place-data';

const LOAD_TIME = 1800;

function Bone({ style }: { style: ViewStyle }) {
  const { colors, scheme } = useTheme();
  const band = scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF';
  return (
    <Shimmer
      style={[styles.bone, { backgroundColor: colors.surfacePressed }, style]}
      linearGradients={['transparent', band, 'transparent']}
    />
  );
}

/** Same shapes and spacing as the loaded details below. */
function DetailsSkeleton() {
  return (
    <View style={styles.content}>
      <Bone style={styles.hero} />
      <Bone style={styles.nameBone} />
      <Bone style={styles.metaBone} />
      <View style={styles.notes}>
        <Bone style={styles.lineBone} />
        <Bone style={styles.lineBone} />
        <Bone style={styles.lineShortBone} />
      </View>
    </View>
  );
}

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = places.find((p) => p.id === id) ?? places[0];
  const details = PLACE_DETAILS[place.id];
  const [loaded, setLoaded] = useState(false);

  // Stand-in for fetching the place's details.
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), LOAD_TIME);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Screen header={{ title: place.name }} scroll={false} bleed>
      <DemoStage
        align="top"
        footer={
          <Button label="Get directions" emoji="🧭" fullWidth disabled={!loaded} onPress={() => {}} />
        }>
        {loaded ? (
          <Animated.View entering={FadeIn.duration(300)} style={styles.content}>
            <Picture art={details.art} style={styles.hero} />
            <Text variant="title" style={styles.name}>
              {place.name}
            </Text>
            <Text color="textSecondary" style={styles.meta}>
              {place.kind} · ★ {place.rating} · {details.hours}
            </Text>
            <View style={styles.notes}>
              <Text variant="label" color="textSecondary">
                {place.address}
              </Text>
              <Text>{details.notes}</Text>
            </View>
          </Animated.View>
        ) : (
          <DetailsSkeleton />
        )}
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 8 },
  content: { gap: 0 },
  hero: { height: 210, borderRadius: 22 },
  name: { marginTop: spacing.xl },
  meta: { marginTop: spacing.xs },
  notes: { marginTop: spacing.xl, gap: spacing.sm },
  nameBone: { width: '60%', height: 24, marginTop: spacing.xl + 3 },
  metaBone: { width: '75%', height: 14, marginTop: spacing.sm + 3 },
  lineBone: { height: 14 },
  lineShortBone: { width: '55%', height: 14 },
});
