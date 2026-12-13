/**
 * Confirmation Code Field · Verify phone number
 *
 * The step after "Send me a code": six cells with `textContentType="oneTimeCode"` (iOS
 * offers the code from Messages above the keyboard; Android uses `autoComplete="sms-otp"`,
 * which `CodeField` sets for you), a resend link that unlocks after a countdown, and an
 * automatic check once the code is complete. `useBlurOnFulfill` closes the keyboard on the
 * last digit; `useClearByFocusCell` lets you tap a digit to fix it. Any code passes here,
 * in place of your server check.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * and the Continue button (in the footer) above it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, IconTile, Text as Label, spacing, useColors } from '@/design-system';

const CELL_COUNT = 6;
const RESEND_AFTER = 20;

type Status = 'typing' | 'checking' | 'verified';

export function VerifyPhoneDemo() {
  const colors = useColors();
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>('typing');
  const [seconds, setSeconds] = useState(RESEND_AFTER);

  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });

  function onChangeText(text: string) {
    if (status === 'verified') return;
    setValue(text);
    setStatus(text.length === CELL_COUNT ? 'checking' : 'typing');
  }
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: onChangeText,
  });

  // Resend countdown: stops at zero.
  useEffect(() => {
    if (seconds <= 0 || status === 'verified') return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, status]);

  // Stand-in for checking the code with your server.
  useEffect(() => {
    if (status !== 'checking') return;
    const timer = setTimeout(() => setStatus('verified'), 900);
    return () => clearTimeout(timer);
  }, [status]);

  const verified = status === 'verified';

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={<Button label="Continue" fullWidth disabled={!verified} onPress={() => {}} />}>
      <View style={styles.header}>
        <IconTile emoji={verified ? '✅' : '💬'} color={colors.surfaceMuted} size={56} />
        <Label variant="title" align="center">
          {verified ? 'Number verified' : 'Enter the code'}
        </Label>
        <Label color="textSecondary" align="center">
          We texted a 6-digit code to +1 (415) ••• 0142
        </Label>
      </View>

      <CodeField
        ref={ref}
        {...clearProps}
        value={value}
        onChangeText={onChangeText}
        cellCount={CELL_COUNT}
        autoFocus
        editable={!verified}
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
                backgroundColor: colors.surface,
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

      {status === 'checking' ? (
        <Label variant="label" color="textSecondary" align="center">
          Checking…
        </Label>
      ) : verified ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <Card padding="md" style={styles.done}>
            <Label variant="label" color="success" align="center">
              Friends can now find you by your number
            </Label>
          </Card>
        </Animated.View>
      ) : seconds > 0 ? (
        <Label variant="label" color="textSecondary" align="center">
          Resend code in 0:{String(seconds).padStart(2, '0')}
        </Label>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          label="Resend code"
          onPress={() => setSeconds(RESEND_AFTER)}
          style={styles.resend}
        />
      )}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  root: { marginHorizontal: spacing.sm },
  header: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.lg },
  cell: {
    width: 48,
    height: 60,
    borderRadius: 14,
    borderCurve: 'continuous',
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: { fontSize: 28, fontWeight: '600' },
  done: { alignItems: 'center' },
  resend: { alignSelf: 'center' },
});
