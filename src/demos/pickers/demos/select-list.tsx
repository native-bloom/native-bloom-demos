/**
 * Pickers · Select list
 *
 * `SelectList` is the list inside `SelectPicker`, rendered inline: rows with an `icon` and
 * a `description`, a search field past eight options, and check marks. `multiple` makes
 * the value an array and shows checkboxes; `maxSelected` caps it. Here it picks who to
 * invite, up to four friends.
 *
 * Searching opens the keyboard: the stage keeps the list above it (`DemoStage
 * avoidKeyboard`, built on react-native-keyboard-controller), the card shrinks with
 * `flexShrink: 1` and the list scrolls inside it. A tap outside closes the keyboard.
 */
import { SelectList } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { people } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Card, Text } from '@/design-system';

const FRIENDS = [
  ...people,
  { id: 'maya', name: 'Maya Chen', handle: '@mayachen' },
  { id: 'noa', name: 'Noa Levi', handle: '@noalevi' },
  { id: 'jo', name: 'Jo Park', handle: '@jopark' },
  { id: 'kai', name: 'Kai Rivera', handle: '@kairivera' },
].map((person) => ({
  label: person.name,
  value: person.id,
  description: person.handle,
  icon: <Avatar name={person.name} size={36} />,
}));

export function SelectListDemo() {
  const [invited, setInvited] = useState<string[]>(['alex']);

  return (
    <DemoStage avoidKeyboard align="top">
      <View style={styles.heading}>
        <Text variant="heading">Invite to game night</Text>
        <Text variant="label" color="textSecondary">
          {invited.length} of 4 invited
        </Text>
      </View>
      {/* Shrinks to the space above the keyboard while searching; the list scrolls inside. */}
      <Card padding="sm" style={styles.shrink}>
        <SelectList
          style={styles.shrink}
          multiple
          maxSelected={4}
          options={FRIENDS}
          value={invited}
          onChange={setInvited}
          searchPlaceholder="Search friends"
        />
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 2 },
  shrink: { flexShrink: 1 },
});
