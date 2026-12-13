/**
 * Credit Card Input · Add payment method
 *
 * The usual "add a card" screen: `CreditCardView` previews the card above
 * `CreditCardInput`, following it through `onChange` (values and issuer) and
 * `onFocusField` (highlight and flip for the CVC). The form's `valid` flag turns the Save
 * button on. Saving closes the keyboard and shows the card as the new default, with only
 * its last four digits (on the card view too).
 *
 * Out of the box the form's text is black; the color lines only make it readable in
 * dark mode.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the card,
 * the form and the Save button (in the footer) above it.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardController } from 'react-native-keyboard-controller';
import Animated, { FadeIn } from 'react-native-reanimated';
import {
  CreditCardInput,
  CreditCardView,
  type CreditCardFormData,
  type CreditCardFormField,
} from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, IconTile, ListRow, useColors } from '@/design-system';

const BRANDS: Record<string, string> = {
  'visa': 'Visa',
  'mastercard': 'Mastercard',
  'american-express': 'Amex',
  'discover': 'Discover',
  'jcb': 'JCB',
  'diners-club': 'Diners Club',
};

export function AddPaymentMethodDemo() {
  const colors = useColors();
  const [form, setForm] = useState<CreditCardFormData>();
  const [focusedField, setFocusedField] = useState<CreditCardFormField>();
  const [saved, setSaved] = useState(false);

  const values = form?.values;
  const last4 = values?.number.replace(/\s/g, '').slice(-4);
  const brand = values?.type ? (BRANDS[values.type] ?? 'Card') : 'Card';

  function save() {
    void KeyboardController.dismiss();
    setFocusedField(undefined);
    setSaved(true);
  }

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={
        <Button
          label={saved ? 'Saved' : 'Save card'}
          emoji={saved ? '✅' : undefined}
          fullWidth
          disabled={!form?.valid || saved}
          onPress={save}
        />
      }>
      <CreditCardView
        focusedField={focusedField}
        type={values?.type}
        // Once saved, show the card the way a wallet keeps it: last four digits only.
        number={saved ? `•••• •••• •••• ${last4}` : values?.number}
        expiry={values?.expiry}
        cvc={saved ? undefined : values?.cvc}
        name="Sam Lee"
        style={styles.card}
      />
      {saved ? (
        <Animated.View entering={FadeIn.duration(250)}>
          <Card padding={0}>
            <ListRow
              leading={<IconTile emoji="💳" color={colors.accentSoft} size={44} />}
              title={`${brand} •••• ${last4}`}
              subtitle={`Expires ${values?.expiry} · Default card`}
            />
          </Card>
        </Animated.View>
      ) : (
        <Card padding="xs">
          <CreditCardInput
            autoFocus
            onChange={setForm}
            onFocusField={setFocusedField}
            labelStyle={{ color: colors.text }}
            inputStyle={{ color: colors.text }}
          />
        </Card>
      )}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center', marginTop: 8 },
});
