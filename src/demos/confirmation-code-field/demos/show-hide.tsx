/**
 * Confirmation Code Field · Show and hide code
 *
 * Since `renderCell` decides what each cell shows, hiding the code is one condition:
 * a dot while hidden, the `symbol` while shown. The value itself never changes, so
 * toggling is instant and the field keeps its focus.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor, useClearByFocusCell } from 'react-native-confirmation-code-field';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Button, Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;

export function ShowHideDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [hidden, setHidden] = useState(true);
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
                {symbol ? (hidden ? '●' : symbol) : isFocused ? <Cursor /> : null}
              </Text>
            </View>
          )}
        />
        <Button
          variant="soft"
          size="sm"
          emoji={hidden ? '👀' : '🙈'}
          label={hidden ? 'Show code' : 'Hide code'}
          onPress={() => setHidden((h) => !h)}
          style={styles.toggle}
        />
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
  toggle: { alignSelf: 'center' },
});
