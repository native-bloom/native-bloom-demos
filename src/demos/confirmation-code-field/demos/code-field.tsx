/**
 * Confirmation Code Field · Code field
 *
 * `CodeField` is one invisible `TextInput` stretched over cells you draw in `renderCell`.
 * Each cell gets its `symbol` (the character typed there, or '') and `isFocused` (true for
 * the next cell to fill while the field has focus). `Cursor` blinks in that cell. Because
 * there is only one input, fast typing and pasting never lose characters, and
 * `textContentType="oneTimeCode"` lets iOS fill a code from Messages.
 *
 * Cells are plain React Native: a View with the border, a Text inside. Keep the border on
 * the View (iOS draws single-side borders on Text badly).
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;

export function CodeFieldDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter the 6-digit code
        </Label>
        <CodeField
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          autoFocus
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          rootStyle={styles.root}
          renderCell={({ index, symbol, isFocused }) => (
            <View
              key={index}
              style={[
                styles.cell,
                { borderColor: isFocused ? colors.text : colors.border },
              ]}>
              <Text style={[styles.symbol, { color: colors.text }]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  root: { marginTop: 20 },
  cell: {
    width: 44,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: { fontSize: 26, fontWeight: '600' },
});
