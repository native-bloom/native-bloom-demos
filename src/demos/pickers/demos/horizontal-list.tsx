/**
 * Pickers · Segments and chips
 *
 * `HorizontalList` is a row of choices: `variant="segmented"` is a track with a sliding
 * thumb, `variant="chips"` separate pills that scroll when they don't fit. Items are
 * `{ label, value, icon? }`; `showArrows` adds ‹ › buttons that scroll the chips a page at
 * a time. Both are controlled: pass `value` and set it in `onChange`. Here the segments
 * sort the memories and the chips filter them.
 *
 * Extra package: react-native-reanimated, only for the rows sliding into their new order.
 */
import { HorizontalList } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, Text as RNText, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import { memories } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Card, IconTile, Text } from '@/design-system';

type Order = 'newest' | 'oldest';

const ORDERS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
] as const satisfies readonly { label: string; value: Order }[];

const icon = (emoji: string) => <RNText style={{ fontSize: 14 }}>{emoji}</RNText>;

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Cooking', value: 'Cooking', icon: icon('🍳') },
  { label: 'Cafes', value: 'Cafes', icon: icon('🍵') },
  { label: 'Desserts and Baking', value: 'Desserts and Baking', icon: icon('🧁') },
  { label: 'Surf', value: 'Surf', icon: icon('🏄') },
  { label: 'Skate', value: 'Skate', icon: icon('🛹') },
];

export function HorizontalListDemo() {
  const [order, setOrder] = useState<Order>('newest');
  const [category, setCategory] = useState('all');
  const filtered = memories.filter((m) => category === 'all' || m.category === category);
  // The fixtures are newest first.
  const shown = order === 'newest' ? filtered : [...filtered].reverse();

  return (
    <DemoStage align="top">
      <HorizontalList items={ORDERS} value={order} onChange={setOrder} accessibilityLabel="Sort" />
      <HorizontalList
        variant="chips"
        items={CATEGORIES}
        value={category}
        onChange={setCategory}
        showArrows
        arrowPosition="overlay"
        accessibilityLabel="Category"
      />
      <View style={styles.list}>
        {shown.length ? (
          shown.map((memory) => (
            <Animated.View key={memory.id} layout={LinearTransition}>
              <Card style={styles.row}>
                <IconTile emoji={memory.emoji} color={memory.color} />
                <View style={styles.rowText}>
                  <Text variant="bodyStrong" numberOfLines={1}>
                    {memory.title}
                  </Text>
                  <Text variant="label" color="textSecondary">
                    {memory.category} · {memory.ago}
                  </Text>
                </View>
              </Card>
            </Animated.View>
          ))
        ) : (
          <Text color="textSecondary" align="center">
            No memories here yet
          </Text>
        )}
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1, gap: 2 },
});
