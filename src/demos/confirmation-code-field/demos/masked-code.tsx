/**
 * Confirmation Code Field · Masked code
 *
 * `MaskSymbol` shows the digit you just typed and swaps it for `maskSymbol` after `delay`
 * (500 ms by default), like a password field on a phone. Pass
 * `isLastFilledCell={isLastFilledCell(value, index)}` so a digit is masked at once when
 * you type the next one, instead of waiting out its delay.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  MaskSymbol,
  isLastFilledCell,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;

export function MaskedCodeDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter your passcode
        </Label>
        <CodeField
          {...clearProps}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          autoFocus
          keyboardType="number-pad"
          rootStyle={styles.root}
          renderCell={({ index, symbol, isFocused }) => (
            <View
              key={index}
              onLayout={getCellOnLayoutHandler(index)}
              style={[
                styles.cell,
                { borderColor: isFocused ? colors.text : colors.border },
              ]}>
              <Text style={[styles.symbol, { color: colors.text }]}>
                {symbol ? (
                  <MaskSymbol maskSymbol="●" isLastFilledCell={isLastFilledCell(value, index)}>
                    {symbol}
                  </MaskSymbol>
                ) : isFocused ? (
                  <Cursor />
                ) : null}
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
