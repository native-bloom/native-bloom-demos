/**
 * Fast Shimmer · Photo grid loading
 *
 * An album whose photos arrive one at a time. Every tile starts as a bone with a
 * `Shimmer` and swaps to its picture when that picture's (simulated) load finishes, so the
 * grid fills in out of order, the way images from a network do. All bones share one
 * `ShimmerProvider`, so the sweep stays in step across the grid while tiles drop out of
 * it. "Reload" starts over.
 *
 * The pictures are the app's sticker art; in an app, swap a tile when its image's
 * `onLoad` fires.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';
import Animated, { FadeIn } from 'react-native-reanimated';

import { stickerArt, type StickerArt } from '@/demos/_shared/fixtures';
import { Picture } from '@/demos/_shared/picture';
import { DemoStage } from '@/demos/_shared/stage';
import { Button, Text, spacing, useTheme } from '@/design-system';

const PHOTOS: { id: string; art: StickerArt; loadsAfter: number }[] = [
  { id: 'a', art: stickerArt.tileSurf, loadsAfter: 700 },
  { id: 'b', art: stickerArt.tileCode, loadsAfter: 1500 },
  { id: 'c', art: stickerArt.tileDuck, loadsAfter: 1000 },
  { id: 'd', art: stickerArt.tileSkate, loadsAfter: 2300 },
  { id: 'e', art: stickerArt.cardSurf, loadsAfter: 1800 },
  { id: 'f', art: stickerArt.cardDev, loadsAfter: 2700 },
];

function Tile({ art, loadsAfter }: { art: StickerArt; loadsAfter: number }) {
  const { colors, scheme } = useTheme();
  const [loaded, setLoaded] = useState(false);

  // Stand-in for the image download.
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), loadsAfter);
    return () => clearTimeout(timer);
  }, [loadsAfter]);

  if (loaded) {
    return (
      <Animated.View entering={FadeIn.duration(350)} style={styles.tile}>
        <Picture art={art} style={styles.picture} />
      </Animated.View>
    );
  }
  return (
    <Shimmer
      style={[styles.tile, styles.bone, { backgroundColor: colors.surfacePressed }]}
      linearGradients={['transparent', scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF', 'transparent']}
    />
  );
}

export function PhotoGridLoadingDemo() {
  const [round, setRound] = useState(0);

  return (
    <DemoStage align="top">
      <View style={styles.header}>
        <View>
          <Text variant="title">Summer with Alex</Text>
          <Text variant="label" color="textSecondary">
            6 photos · Rockaway Beach
          </Text>
        </View>
        <Button
          variant="soft"
          size="sm"
          emoji="🔄"
          label="Reload"
          onPress={() => setRound((n) => n + 1)}
        />
      </View>
      <ShimmerProvider key={round} duration={1500}>
        <View style={styles.grid}>
          {PHOTOS.map((photo) => (
            <Tile key={photo.id} art={photo.art} loadsAfter={photo.loadsAfter} />
          ))}
        </View>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tile: { width: '47.5%', aspectRatio: 1 },
  bone: { overflow: 'hidden', borderRadius: 20 },
  picture: { flex: 1, borderRadius: 20 },
});
