/**
 * Credit Card Input · Card that flips for CVC
 *
 * `CreditCardView` follows `CreditCardInput` through two callbacks: `onChange` hands over
 * the formatted values and the detected issuer (`values.type`, for the logo), and
 * `onFocusField` says which field has focus. Pass that as `focusedField`: the card shows
 * the field in bold white, and flips to its back for the CVC (Amex stays on the front,
 * where its CVC is printed).
 *
 * `CreditCardInput` doesn't move focus by itself; tap the next field (the lite input
 * does move on). Out of the box the form's text is black; the color lines only make it
 * readable in dark mode.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the card
 * and form above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import {
  CreditCardInput,
  CreditCardView,
  type CreditCardFormData,
  type CreditCardFormField,
} from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, useColors } from '@/design-system';

export function CardFlipDemo() {
  const colors = useColors();
  const [form, setForm] = useState<CreditCardFormData>();
  const [focusedField, setFocusedField] = useState<CreditCardFormField>();

  return (
    <DemoStage avoidKeyboard align="top">
      <CreditCardView
        focusedField={focusedField}
        type={form?.values.type}
        number={form?.values.number}
        expiry={form?.values.expiry}
        cvc={form?.values.cvc}
        style={styles.card}
      />
      <Card padding="xs">
        <CreditCardInput
          autoFocus
          onChange={setForm}
          onFocusField={setFocusedField}
          labelStyle={{ color: colors.text }}
          inputStyle={{ color: colors.text }}
        />
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center', marginTop: 8 },
});
