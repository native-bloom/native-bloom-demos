/**
 * Pickers · Emoji picker
 *
 * `EmojiPicker` is an emoji keyboard in plain JavaScript: categories, search, skin tones
 * (long-press an emoji) and recently used. `onSelect` gets the character, here added to a
 * reply. The data ships with the library, so it works offline and needs no fonts.
 *
 * The data runs ahead of phones' emoji fonts: an emoji newer than the device's font shows
 * as an empty box. `maxEmojiVersion` hides those (iOS 26.5 draws up to Emoji 17; on older
 * Android pick a lower version).
 *
 * The search field opens the keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-
 * controller) keeps the picker above it, and a tap outside closes it. Emoji taps go
 * through while the keyboard is up (the grid persists taps).
 */
import { EmojiPicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Card, Text } from '@/design-system';

export function EmojiPickerDemo() {
  const [reply, setReply] = useState('Save me a seat ');

  return (
    <DemoStage avoidKeyboard align="top">
      <Card style={styles.message}>
        <Avatar name="Alex Smith" size={36} />
        <View style={styles.messageText}>
          <Text variant="bodyStrong">Alex Smith</Text>
          <Text color="textSecondary">Matcha at Plentea, 5 pm?</Text>
        </View>
      </Card>
      <Card style={styles.reply}>
        <Text variant="heading">{reply}</Text>
      </Card>
      {/* While searching, the card shrinks above the keyboard and clips the picker's bottom
          (the category bar); the search field and results stay in view. */}
      <Card padding={0} style={styles.pickerCard}>
        <EmojiPicker
          height={360}
          maxEmojiVersion={17}
          onSelect={(emoji) => setReply((text) => text + emoji)}
        />
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  message: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  messageText: { flex: 1, gap: 2 },
  reply: { minHeight: 64, justifyContent: 'center' },
  pickerCard: { overflow: 'hidden', flexShrink: 1 },
});
