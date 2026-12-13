import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import { DemoStage } from '@/demos/_shared/stage';
import { IconTile, Screen, Text as Label, spacing, useColors } from '@/design-system';

const CELL_COUNT = 6;

export default function CodeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });
  const complete = value.length === CELL_COUNT;

  // Stand-in for checking the code with your server; then replace this screen so Back
  // from the welcome screen goes to the email screen, not to a used code.
  useEffect(() => {
    if (!complete) return;
    const timer = setTimeout(
      () => router.replace('/flows/confirmation-code-field/sign-in-flow/welcome'),
      900,
    );
    return () => clearTimeout(timer);
  }, [complete, router]);

  return (
    <Screen header={{ title: 'Check your email' }} scroll={false} bleed>
      <DemoStage align="top" avoidKeyboard>
        <View style={styles.header}>
          <IconTile emoji="📩" color={colors.surfaceMuted} size={56} />
          <Label color="textSecondary" align="center">
            Enter the 6-digit code we sent to{'\n'}
            <Label variant="bodyStrong">{email}</Label>
          </Label>
        </View>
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
                  backgroundColor: colors.surface,
                  borderColor: isFocused ? colors.text : colors.border,
                },
              ]}>
              <Text style={[styles.symbol, { color: colors.text }]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
        <Label variant="label" color="textSecondary" align="center">
          {complete ? 'Signing you in…' : 'The code expires in 10 minutes'}
        </Label>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: { marginHorizontal: spacing.sm },
  header: { alignItems: 'center', gap: spacing.md, marginTop: spacing.lg },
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
});
