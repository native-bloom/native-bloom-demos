/**
 * Fast Shimmer · Feed loading
 *
 * The memories feed while it loads: the same rows, as bones, inside a `ShimmerProvider`,
 * then the real rows fade in. The skeleton matches the row layout (tile, title, subtitle),
 * so nothing jumps when the content arrives. Unmounting the skeleton stops the shared
 * animation: the provider runs only while a `Shimmer` is mounted. The timer stands in for
 * your request; "Reload" shows the loading state again.
 *
 * Extra package: react-native-reanimated (the fade, already a peer of the library).
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';
import Animated, { FadeIn } from 'react-native-reanimated';

import { memories } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, IconTile, ListRow, Text, spacing, useTheme } from '@/design-system';

const ROWS = memories.slice(0, 5);

function SkeletonRow({ divider }: { divider: boolean }) {
  const { colors, scheme } = useTheme();
  const band = ['transparent', scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF', 'transparent'];
  const bone = [styles.bone, { backgroundColor: colors.surfacePressed }];
  return (
    <View
      style={[
        styles.row,
        divider && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
      ]}>
      <Shimmer style={[...bone, styles.tile]} linearGradients={band} />
      <View style={styles.rowText}>
        <Shimmer style={[...bone, styles.title]} linearGradients={band} />
        <Shimmer style={[...bone, styles.subtitle]} linearGradients={band} />
      </View>
    </View>
  );
}

export function FeedLoadingDemo() {
  const [loads, setLoads] = useState(0);
  const [loading, setLoading] = useState(true);

  // Stand-in for fetching the feed.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, [loads]);

  function reload() {
    setLoading(true);
    setLoads((n) => n + 1);
  }

  return (
    <DemoStage align="top">
      <View style={styles.header}>
        <Text variant="title">Memories</Text>
        <Button
          variant="soft"
          size="sm"
          emoji="🔄"
          label="Reload"
          disabled={loading}
          onPress={reload}
        />
      </View>
      <Card padding={0}>
        {loading ? (
          <ShimmerProvider duration={1500}>
            {ROWS.map((memory, index) => (
              <SkeletonRow key={memory.id} divider={index > 0} />
            ))}
          </ShimmerProvider>
        ) : (
          ROWS.map((memory, index) => (
            <Animated.View key={memory.id} entering={FadeIn.duration(300).delay(index * 60)}>
              <ListRow
                divider={index > 0}
                leading={<IconTile emoji={memory.emoji} color={memory.color} size={44} />}
                title={memory.title}
                subtitle={`${memory.category} · ${memory.ago}`}
              />
            </Animated.View>
          ))
        )}
      </Card>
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
  bone: { overflow: 'hidden', borderRadius: 7 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    height: 76,
  },
  rowText: { flex: 1, gap: 8 },
  tile: { width: 44, height: 44, borderRadius: 12 },
  title: { width: '75%', height: 14 },
  subtitle: { width: '40%', height: 12 },
});
