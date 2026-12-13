/**
 * Credit Card Input · Credit card input
 *
 * `CreditCardInput` is the full card form: card number, expiry and CVC with labels. It
 * formats while you type (spaces in the number by card brand, the slash in the expiry,
 * CVC length by brand) and hands every change to `onChange` as
 * `{ valid, values, status }`. `autoFocus` opens the number field with the keyboard.
 * It doesn't move to the next field by itself, and a Visa number takes up to 19 digits
 * (card-validator allows 16, 18 and 19), so the field keeps accepting digits after 16.
 *
 * Out of the box the labels and typed text are black. The two color lines below
 * (`labelStyle`, `inputStyle`) only make them readable in dark mode.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the form
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { CreditCardInput, type CreditCardFormData } from 'react-native-credit-card-input';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { useColors } from '@/design-system';

export function CardInputDemo() {
  const colors = useColors();
  const [, setForm] = useState<CreditCardFormData>();

  return (
    <DemoStage avoidKeyboard>
      <Showcase padding="xs">
        <CreditCardInput
          autoFocus
          onChange={setForm}
          labelStyle={{ color: colors.text }}
          inputStyle={{ color: colors.text }}
        />
      </Showcase>
    </DemoStage>
  );
}
