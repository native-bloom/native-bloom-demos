/**
 * Credit Card Input · Headless card fields
 *
 * `useCreditCardForm(onChange)` is the formatting and validation behind the library's
 * inputs, without any UI. It returns `values` (formatted: spaces in the number by
 * brand, the slash in the expiry, the CVC cut to the brand's length, plus `type`), `status`
 * per field (`incomplete`, `invalid`, `valid`) and `onChangeValue(field, text)` to call
 * from your own `TextInput`s. `onChange` gets the same `{ valid, values, status }` object
 * as the components.
 *
 * Here the fields are plain React Native: the border turns green or red with the status,
 * the brand shows inside the number field, the CVC hint follows the brand (four digits for
 * Amex), and focus moves on when a field becomes valid.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the card
 * above it, and a tap outside closes it.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import {
  useCreditCardForm,
  type CreditCardFormData,
  type ValidationState,
} from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, Text, radius, spacing, useColors } from '@/design-system';

const BRANDS: Record<string, string> = {
  'visa': 'Visa',
  'mastercard': 'Mastercard',
  'american-express': 'Amex',
  'discover': 'Discover',
  'jcb': 'JCB',
  'diners-club': 'Diners',
  'unionpay': 'UnionPay',
  'maestro': 'Maestro',
};

export function HeadlessFormDemo() {
  const colors = useColors();
  const [form, setForm] = useState<CreditCardFormData>();
  const { values, status, onChangeValue } = useCreditCardForm(setForm);

  const expiryRef = useRef<TextInput>(null);
  const cvcRef = useRef<TextInput>(null);

  // Move on as soon as a field becomes valid.
  useEffect(() => {
    if (status.number === 'valid') expiryRef.current?.focus();
  }, [status.number]);
  useEffect(() => {
    if (status.expiry === 'valid') cvcRef.current?.focus();
  }, [status.expiry]);

  const border = (state: ValidationState) =>
    state === 'valid' ? colors.success : state === 'invalid' ? colors.danger : 'transparent';

  const fieldStyle = (state: ValidationState) => [
    styles.field,
    { backgroundColor: colors.surfaceMuted, borderColor: border(state) },
  ];
  const inputStyle = [styles.input, { color: colors.text }];
  const isAmex = values.type === 'american-express';

  return (
    <DemoStage avoidKeyboard>
      <Card padding="xl" style={styles.card}>
        <Text variant="heading">Card details</Text>

        <View style={fieldStyle(status.number)}>
          <TextInput
            autoFocus
            value={values.number}
            onChangeText={(text) => onChangeValue('number', text)}
            placeholder="Card number"
            placeholderTextColor={colors.textTertiary}
            keyboardType="number-pad"
            autoComplete="cc-number"
            style={inputStyle}
          />
          {values.type ? (
            <Text variant="label" color="textSecondary">
              {BRANDS[values.type] ?? values.type}
            </Text>
          ) : null}
        </View>

        <View style={styles.row}>
          <View style={[fieldStyle(status.expiry), styles.half]}>
            <TextInput
              ref={expiryRef}
              value={values.expiry}
              onChangeText={(text) => onChangeValue('expiry', text)}
              placeholder="MM/YY"
              placeholderTextColor={colors.textTertiary}
              keyboardType="number-pad"
              autoComplete="cc-exp"
              style={inputStyle}
            />
          </View>
          <View style={[fieldStyle(status.cvc), styles.half]}>
            <TextInput
              ref={cvcRef}
              value={values.cvc}
              onChangeText={(text) => onChangeValue('cvc', text)}
              placeholder={isAmex ? 'CVC · 4 digits' : 'CVC · 3 digits'}
              placeholderTextColor={colors.textTertiary}
              keyboardType="number-pad"
              autoComplete="cc-csc"
              style={inputStyle}
            />
          </View>
        </View>

        <Text variant="label" color={form?.valid ? 'success' : 'textTertiary'}>
          {form?.valid ? 'Card looks good' : 'Visa, Mastercard, Amex and more'}
        </Text>
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1.5,
  },
  input: { flex: 1, height: '100%', fontSize: 17 },
  row: { flexDirection: 'row', gap: spacing.md },
  half: { flex: 1 },
});
