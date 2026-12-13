/**
 * Confirmation Code Field · PIN with custom keypad
 *
 * An app-lock screen with its own number pad. `showSoftInputOnFocus={false}` keeps the
 * system keyboard away while the field still has focus (so `isFocused` marks the next dot,
 * and a hardware keyboard or paste still works). The keypad writes to the same `value`
 * state the field reads. Cells are dots that fill in; any four digits unlock here, in
 * place of your passcode check.
 *
 * `showSoftInputOnFocus` is a React Native `TextInput` prop: `CodeField` passes every
 * `TextInput` prop through to its input.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CodeField } from 'react-native-confirmation-code-field';

import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Button, ScalePressable, Text, spacing, useColors } from '@/design-system';

const CELL_COUNT = 4;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

type Status = 'locked' | 'checking' | 'unlocked';

export function CustomKeypadDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>('locked');

  function update(next: string) {
    if (status !== 'locked') return;
    setValue(next);
    if (next.length === CELL_COUNT) setStatus('checking');
  }

  function press(key: string) {
    update(key === '⌫' ? value.slice(0, -1) : (value + key).slice(0, CELL_COUNT));
  }

  // Stand-in for checking the passcode.
  useEffect(() => {
    if (status !== 'checking') return;
    const timer = setTimeout(() => setStatus('unlocked'), 500);
    return () => clearTimeout(timer);
  }, [status]);

  function lock() {
    setValue('');
    setStatus('locked');
  }

  const unlocked = status === 'unlocked';

  return (
    <DemoStage align="top">
      <View style={styles.topSpacer} />
      <View style={styles.header}>
        <Avatar name="Sam Lee" size={64} />
        <Text variant="title">{unlocked ? 'Unlocked 🔓' : 'Welcome back, Sam'}</Text>
        <Text color="textSecondary">
          {unlocked ? 'Your memories are ready' : 'Enter your passcode'}
        </Text>
      </View>

      <CodeField
        value={value}
        onChangeText={(text) => update(text.replace(/\D/g, ''))}
        cellCount={CELL_COUNT}
        autoFocus
        showSoftInputOnFocus={false}
        editable={!unlocked}
        keyboardType="number-pad"
        rootStyle={styles.dots}
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                borderColor: unlocked ? colors.success : isFocused ? colors.text : colors.border,
                backgroundColor: symbol
                  ? unlocked
                    ? colors.success
                    : colors.inverse
                  : 'transparent',
              },
            ]}
          />
        )}
      />

      <View style={styles.spacer} />

      {unlocked ? (
        <Button label="Lock again" emoji="🔒" variant="soft" onPress={lock} style={styles.lock} />
      ) : (
        <View style={styles.keypad}>
          {KEYS.map((key, i) =>
            key ? (
              <ScalePressable
                key={key}
                onPress={() => press(key)}
                accessibilityRole="button"
                accessibilityLabel={key === '⌫' ? 'Delete' : key}
                style={[
                  styles.key,
                  { backgroundColor: key === '⌫' ? 'transparent' : colors.surfaceMuted },
                ]}>
                <Text style={styles.keyLabel}>{key}</Text>
              </ScalePressable>
            ) : (
              <View key={`empty-${i}`} style={styles.key} />
            ),
          )}
        </View>
      )}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  topSpacer: { flex: 0.5 },
  header: { alignItems: 'center', gap: spacing.sm },
  dots: {
    alignSelf: 'center',
    width: 4 * 18 + 3 * 22,
    height: 24,
    alignItems: 'center',
  },
  dot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2 },
  spacer: { flex: 1 },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: 24,
    rowGap: 14,
    paddingHorizontal: 24,
    marginBottom: spacing.lg,
  },
  key: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyLabel: { fontSize: 30, lineHeight: 36, fontWeight: '500' },
  lock: { alignSelf: 'center', marginBottom: spacing['3xl'] },
});
