/**
 * Pickers · Menu
 *
 * `Menu` opens a small menu next to its trigger, like iOS's pull-down menus. `actions`
 * are `{ label, icon?, onPress, selected?, destructive?, disabled? }`; `selected` adds a
 * ✓ and `destructive` paints the action red. `children` is the trigger: here a function
 * that gets `open` for the ⋯ button. `openOnLongPress` turns it into a context menu,
 * as on the second card.
 */
import { Menu } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Pressable, StyleSheet, Text as RNText, View } from 'react-native';

import { memories } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Card, Icon, IconTile, Text, useColors } from '@/design-system';

const icon = (emoji: string) => <RNText style={{ fontSize: 16 }}>{emoji}</RNText>;

const MEMORIES = [memories[4]!, memories[3]!, memories[0]!];
// This one opens its menu on a long press instead of a ⋯ button.
const HOLD_ID = memories[3]!.id;

export function MenuDemo() {
  const colors = useColors();
  const [pinned, setPinned] = useState<string[]>([]);
  const [deleted, setDeleted] = useState<string[]>([]);
  const [last, setLast] = useState('Tap ⋯ or hold a memory');

  const actionsFor = (id: string, title: string) => [
    { label: 'Share', icon: icon('📤'), onPress: () => setLast(`Shared “${title}”`) },
    {
      label: 'Pin to profile',
      icon: icon('📌'),
      selected: pinned.includes(id),
      onPress: () =>
        setPinned((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    },
    { label: 'Edit', icon: icon('✏️'), onPress: () => setLast(`Editing “${title}”`) },
    {
      label: 'Delete',
      icon: icon('🗑️'),
      destructive: true,
      onPress: () => {
        setDeleted((list) => [...list, id]);
        setLast(`Deleted “${title}”`);
      },
    },
  ];

  return (
    <DemoStage align="top">
      <Text variant="label" color="textSecondary">
        {last}
      </Text>
      {MEMORIES.filter((memory) => !deleted.includes(memory.id)).map((memory) => {
        const row = (
          <Card style={styles.row}>
            <IconTile emoji={memory.emoji} color={memory.color} />
            <View style={styles.rowText}>
              <Text variant="bodyStrong" numberOfLines={1}>
                {pinned.includes(memory.id) ? '📌 ' : ''}
                {memory.title}
              </Text>
              <Text variant="label" color="textSecondary">
                {memory.category} · {memory.ago}
              </Text>
            </View>
            {memory.id !== HOLD_ID ? (
              <Menu actions={actionsFor(memory.id, memory.title)}>
                {({ open }) => (
                  <Pressable
                    onPress={open}
                    hitSlop={10}
                    accessibilityLabel="Memory options"
                    style={[styles.more, { backgroundColor: colors.surfaceMuted }]}>
                    <Icon name="more" size={18} />
                  </Pressable>
                )}
              </Menu>
            ) : null}
          </Card>
        );
        return memory.id === HOLD_ID ? (
          <Menu
            key={memory.id}
            openOnLongPress
            title={memory.title}
            actions={actionsFor(memory.id, memory.title)}>
            {row}
          </Menu>
        ) : (
          <View key={memory.id}>{row}</View>
        );
      })}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1, gap: 2 },
  more: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
