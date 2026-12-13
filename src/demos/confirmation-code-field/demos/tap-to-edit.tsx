/**
 * Confirmation Code Field · Tap a cell to edit
 *
 * The code field's input always types at the end, so on its own a tap in the middle
 * can't fix one digit. `useClearByFocusCell({ value, setValue })` cuts the code back to
 * the cell you tap, so you type again from there. It returns props to spread on
 * `CodeField` (a press handler) and `getCellOnLayoutHandler(index)`, which each cell's
 * outer view needs as `onLayout` so the hook knows where the cells are.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor, useClearByFocusCell } from 'react-native-confirmation-code-field';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;

export function TapToEditDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter the 6-digit code
        </Label>
        <CodeField
          {...clearProps}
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
              onLayout={getCellOnLayoutHandler(index)}
              style={[
                styles.cell,
                {
                  borderColor: isFocused ? colors.text : colors.border,
                  backgroundColor: symbol ? colors.surfaceMuted : 'transparent',
                },
              ]}>
              <Text style={[styles.symbol, { color: colors.text }]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
        <Label variant="label" color="textSecondary" align="center">
          Tap any digit to change it
        </Label>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  root: { marginVertical: 20 },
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
