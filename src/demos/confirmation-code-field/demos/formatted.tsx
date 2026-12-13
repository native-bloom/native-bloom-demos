/**
 * Confirmation Code Field · Formatted codes
 *
 * `renderCell` may return more than a cell: return a Fragment with the cell and a
 * separator after it, and the separator sits inside the field without ever being part of
 * the value. A 3–3 verification code, and an 8-character invite code split 4–4 that takes
 * letters (`keyboardType="default"`; `CodeField` already sets
 * `autoCapitalize="characters"`).
 *
 * Switching codes remounts the field (`key`) and clears it. Keyboard:
 * `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field above it,
 * and a tap outside closes it.
 */
import { Fragment, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor, useClearByFocusCell } from 'react-native-confirmation-code-field';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

type Kind = 'verification' | 'invite';

const FORMATS = {
  verification: {
    title: 'Enter the code we texted you',
    cellCount: 6,
    separatorAfter: [2],
    keyboardType: 'number-pad',
  },
  invite: {
    title: 'Have an invite code?',
    cellCount: 8,
    separatorAfter: [3],
    keyboardType: 'default',
  },
} as const;

const OPTIONS: { value: Kind; label: string; emoji: string }[] = [
  { value: 'verification', label: 'Verification', emoji: '💬' },
  { value: 'invite', label: 'Invite code', emoji: '🎟️' },
];

export function FormattedDemo() {
  const [kind, setKind] = useState<Kind>('verification');

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={kind} options={OPTIONS} onChange={setKind} />}>
        <FormattedField key={kind} kind={kind} />
      </Showcase>
    </DemoStage>
  );
}

function FormattedField({ kind }: { kind: Kind }) {
  const colors = useColors();
  const format = FORMATS[kind];
  const [value, setValue] = useState('');
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });
  const small = format.cellCount > 6;

  return (
    <>
      <Label variant="heading" align="center">
        {format.title}
      </Label>
      <CodeField
        {...clearProps}
        value={value}
        onChangeText={(text) => setValue(text.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
        cellCount={format.cellCount}
        autoFocus
        keyboardType={format.keyboardType}
        textContentType={kind === 'verification' ? 'oneTimeCode' : 'none'}
        rootStyle={styles.root}
        renderCell={({ index, symbol, isFocused }) => (
          <Fragment key={index}>
            <View
              onLayout={getCellOnLayoutHandler(index)}
              style={[
                small ? styles.cellSmall : styles.cell,
                { borderColor: isFocused ? colors.text : colors.border },
              ]}>
              <Text style={[small ? styles.symbolSmall : styles.symbol, { color: colors.text }]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
            {(format.separatorAfter as readonly number[]).includes(index) ? (
              <View style={[styles.separator, { backgroundColor: colors.textTertiary }]} />
            ) : null}
          </Fragment>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  root: { marginTop: 20, alignItems: 'center' },
  cell: {
    width: 42,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellSmall: {
    width: 34,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: { fontSize: 26, fontWeight: '600' },
  symbolSmall: { fontSize: 20, fontWeight: '600' },
  separator: { width: 12, height: 3, borderRadius: 2 },
});
