/**
 * Credit Card Input · Live validation
 *
 * Every keystroke calls `onChange` with the whole form:
 * `{ valid, values: { number, expiry, cvc, type }, status: { number, expiry, cvc } }`.
 * Each status is `incomplete` while the field could still become valid, `invalid` once
 * it can't (a number that fails the Luhn check, an expiry in the past), and `valid`.
 * `valid` is true when all three are. `values.type` is the detected issuer, from the
 * first digits.
 *
 * The status card below is plain React Native that reads that object. Out of the box the
 * form's text is black; the color lines only make it readable in dark mode.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps both cards
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CreditCardInput,
  type CreditCardFormData,
  type ValidationState,
} from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Badge, Card, Text, spacing, useColors, type BadgeTone } from '@/design-system';

const TONES: Record<ValidationState, BadgeTone> = {
  incomplete: 'neutral',
  invalid: 'danger',
  valid: 'success',
};

const LABELS: Record<ValidationState, string> = {
  incomplete: 'Incomplete',
  invalid: 'Invalid',
  valid: 'Valid',
};

const BRANDS: Record<string, string> = {
  'visa': 'Visa',
  'mastercard': 'Mastercard',
  'american-express': 'American Express',
  'discover': 'Discover',
  'jcb': 'JCB',
  'diners-club': 'Diners Club',
  'unionpay': 'UnionPay',
  'maestro': 'Maestro',
};

export function ValidationStatusDemo() {
  const colors = useColors();
  const [form, setForm] = useState<CreditCardFormData>();
  const status = form?.status ?? { number: 'incomplete', expiry: 'incomplete', cvc: 'incomplete' };
  const brand = form?.values.type ? BRANDS[form.values.type] : undefined;

  return (
    <DemoStage avoidKeyboard>
      <Card padding="xs">
        <CreditCardInput
          autoFocus
          onChange={setForm}
          labelStyle={{ color: colors.text }}
          inputStyle={{ color: colors.text }}
        />
      </Card>
      <Card padding="lg" style={styles.status}>
        <Row label="Card brand">
          <Text variant="label" color={brand ? 'text' : 'textTertiary'}>
            {brand ?? 'Not detected yet'}
          </Text>
        </Row>
        <Row label="Number">
          <Badge label={LABELS[status.number]} tone={TONES[status.number]} />
        </Row>
        <Row label="Expiry">
          <Badge label={LABELS[status.expiry]} tone={TONES[status.expiry]} />
        </Row>
        <Row label="CVC">
          <Badge label={LABELS[status.cvc]} tone={TONES[status.cvc]} />
        </Row>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <Row label="Ready to pay">
          <Text variant="bodyStrong" color={form?.valid ? 'success' : 'textTertiary'}>
            {form?.valid ? 'Yes' : 'Not yet'}
          </Text>
        </Row>
      </Card>
    </DemoStage>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text variant="label" color="textSecondary">
        {label}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  status: { gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 24,
  },
  divider: { height: StyleSheet.hairlineWidth },
});
