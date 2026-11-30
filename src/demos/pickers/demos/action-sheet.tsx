/**
 * Pickers · Action sheet
 *
 * `ActionSheet` slides up a list of actions: a floating card with Cancel on iOS, rows on
 * the sheet in Material. `title` and `message` say what the actions apply to; an action can
 * carry an `icon`, a `description`, a ✓ (`selected`) or `destructive` red. `useActionSheet`
 * shows one from any handler without a `visible` state: render its `actionSheet` once and
 * call `show()` with the sheet's props.
 */
import { useActionSheet } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Text as RNText } from 'react-native';

import { DemoStage, Trigger, TriggerStack } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

const icon = (emoji: string) => <RNText style={{ fontSize: 20 }}>{emoji}</RNText>;

type Sort = 'newest' | 'oldest' | 'friends';

const SORTS: { value: Sort; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'friends', label: 'By friend' },
];

export function ActionSheetDemo() {
  const { show, actionSheet } = useActionSheet();
  const [sort, setSort] = useState<Sort>('newest');
  const [last, setLast] = useState('Nothing yet');

  return (
    <DemoStage
      footer={
        <Text variant="label" color="textSecondary">
          Last action: {last}
        </Text>
      }>
      <TriggerStack>
        <Trigger
          emoji="📷"
          label="Change profile photo"
          onPress={() =>
            show({
              title: 'Profile photo',
              actions: [
                { label: 'Take photo', onPress: () => setLast('Take photo') },
                { label: 'Choose from library', onPress: () => setLast('Choose from library') },
                {
                  label: 'Remove photo',
                  destructive: true,
                  onPress: () => setLast('Remove photo'),
                },
              ],
            })
          }
        />
        <Trigger
          emoji="↕️"
          label="Sort memories"
          onPress={() =>
            show({
              title: 'Sort by',
              actions: SORTS.map((option) => ({
                label: option.label,
                selected: option.value === sort,
                onPress: () => {
                  setSort(option.value);
                  setLast(option.label);
                },
              })),
            })
          }
        />
        <Trigger
          emoji="📤"
          label="Share a memory"
          onPress={() =>
            show({
              title: 'Best matcha place in New York',
              actions: [
                {
                  label: 'Send to Sam',
                  description: 'In your chat',
                  icon: icon('💬'),
                  onPress: () => setLast('Sent to Sam'),
                },
                {
                  label: 'Add to a story',
                  description: 'Friends see it for 24 hours',
                  icon: icon('✨'),
                  onPress: () => setLast('Added to story'),
                },
                {
                  label: 'Copy link',
                  icon: icon('🔗'),
                  onPress: () => setLast('Link copied'),
                },
              ],
            })
          }
        />
        <Trigger
          emoji="🗑️"
          label="Delete memory"
          tone="primary"
          onPress={() =>
            show({
              title: 'Delete this memory?',
              message: 'It’s removed for everyone it was shared with.',
              actions: [
                { label: 'Delete memory', destructive: true, onPress: () => setLast('Deleted') },
              ],
            })
          }
        />
      </TriggerStack>
      {actionSheet}
    </DemoStage>
  );
}
