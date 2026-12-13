/**
 * Confirmation Code Field · Close keyboard when complete
 *
 * `useBlurOnFulfill({ value, cellCount })` returns a ref for `CodeField` and blurs the
 * input as soon as the last cell is filled, so the keyboard drops away and the result has
 * the screen. Here the full code starts a short check (a stand-in for your request).
 * `useClearByFocusCell` pairs with it: tap a digit to reopen the keyboard and edit from
 * there, which also starts a new check when the code is complete again.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;

export function BlurOnFulfillDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });

  const complete = value.length === CELL_COUNT;
  const verified = complete && checked === value;

  // Stand-in for checking the code with your server.
  useEffect(() => {
    if (!complete) return;
    const timer = setTimeout(() => setChecked(value), 900);
    return () => clearTimeout(timer);
  }, [complete, value]);

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter the 6-digit code
        </Label>
        <CodeField
          ref={ref}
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
                  borderColor: verified
                    ? colors.success
                    : isFocused
                      ? colors.text
                      : colors.border,
                },
              ]}>
              <Text style={[styles.symbol, { color: colors.text }]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
        <Label
          variant="label"
          color={verified ? 'success' : 'textSecondary'}
          align="center">
          {verified ? 'Code accepted ✓' : complete ? 'Checking…' : 'Sent to your phone'}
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
