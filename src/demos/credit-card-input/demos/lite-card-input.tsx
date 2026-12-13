/**
 * Credit Card Input · Lite card input
 *
 * `LiteCreditCardInput` fits the whole card into one row. Once the number is valid it
 * slides aside (a `LayoutAnimation`), leaving the brand icon and the last four digits, and
 * moves focus to the expiry, then to the CVC. Tap the icon or the last four digits to slide
 * back to the number.
 *
 * Out of the box the typed text is black; `inputStyle` below only makes it readable in
 * dark mode. The last four digits shown after the slide don't take `inputStyle` (1.0.0):
 * they stay black, so on a dark background they barely show. Android with the old
 * architecture needs `UIManager.setLayoutAnimationEnabledExperimental(true)` for the slide.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the row
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { LiteCreditCardInput, type CreditCardFormData } from 'react-native-credit-card-input';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { useColors } from '@/design-system';

export function LiteCardInputDemo() {
  const colors = useColors();
  const [, setForm] = useState<CreditCardFormData>();

  return (
    <DemoStage avoidKeyboard>
      <Showcase padding="xs">
        <LiteCreditCardInput autoFocus onChange={setForm} inputStyle={{ color: colors.text }} />
      </Showcase>
    </DemoStage>
  );
}
