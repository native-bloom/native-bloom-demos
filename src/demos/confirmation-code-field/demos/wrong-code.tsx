/**
 * Confirmation Code Field · Wrong code shake
 *
 * When the last cell fills, the code is checked (a stand-in for your request). A wrong
 * code turns every cell red, shakes the row, then clears the value so the next try
 * starts at the first cell; typing again removes the red. Only 123456 is accepted here.
 *
 * The shake is a Reanimated `withSequence` on a view around `CodeField` (you could also
 * pass `RootComponent={Animated.View}`). The field never blurs, so the keyboard stays up
 * for the retry.
 *
 * Extra package: react-native-reanimated. Keyboard: `DemoStage avoidKeyboard`
 * (react-native-keyboard-controller) keeps the field above it, and a tap outside closes it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CodeField, Cursor, useClearByFocusCell } from 'react-native-confirmation-code-field';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;
const CORRECT = '123456';

type Status = 'typing' | 'checking' | 'wrong' | 'ok';

export function WrongCodeDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>('typing');
  const shakeX = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shakeX.get() }] }));

  function onChangeText(text: string) {
    setValue(text);
    if (text.length < CELL_COUNT) setStatus('typing');
    else setStatus('checking');
  }

  // Tapping a cell trims the code through the same handler, so the red goes away too.
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: onChangeText,
  });

  // Stand-in for checking the code with your server.
  useEffect(() => {
    if (status !== 'checking') return;
    const timer = setTimeout(() => {
      if (value === CORRECT) {
        setStatus('ok');
        return;
      }
      setStatus('wrong');
      shakeX.set(
        withSequence(
          withTiming(-12, { duration: 50 }),
          withTiming(12, { duration: 70 }),
          withTiming(-9, { duration: 70 }),
          withTiming(9, { duration: 70 }),
          withTiming(-4, { duration: 60 }),
          withTiming(0, { duration: 50 }),
        ),
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [status, value, shakeX]);

  // Clear a wrong code once the shake is over, keeping the red until the next digit.
  useEffect(() => {
    if (status !== 'wrong') return;
    const timer = setTimeout(() => setValue(''), 600);
    return () => clearTimeout(timer);
  }, [status]);

  const tone =
    status === 'wrong' ? colors.danger : status === 'ok' ? colors.success : undefined;

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter the 6-digit code
        </Label>
        <Animated.View style={[styles.root, shakeStyle]}>
          <CodeField
            {...clearProps}
            value={value}
            onChangeText={onChangeText}
            cellCount={CELL_COUNT}
            autoFocus
            editable={status !== 'ok'}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
              <View
                key={index}
                onLayout={getCellOnLayoutHandler(index)}
                style={[
                  styles.cell,
                  {
                    borderColor: tone ?? (isFocused ? colors.text : colors.border),
                    backgroundColor: status === 'wrong' ? colors.danger + '14' : 'transparent',
                  },
                ]}>
                <Text style={[styles.symbol, { color: tone ?? colors.text }]}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              </View>
            )}
          />
        </Animated.View>
        <Label
          variant="label"
          align="center"
          color={status === 'wrong' ? 'danger' : status === 'ok' ? 'success' : 'textSecondary'}>
          {status === 'wrong'
            ? 'That code didn’t match. Try 123456'
            : status === 'ok'
              ? 'You’re in ✓'
              : status === 'checking'
                ? 'Checking…'
                : 'Sent to your phone'}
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
