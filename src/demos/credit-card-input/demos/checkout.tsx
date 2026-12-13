/**
 * Credit Card Input · Card checkout
 *
 * A pickup order paid by card. `LiteCreditCardInput` keeps the payment step to one row
 * under the order: it slides from the number to expiry and CVC by itself, and its
 * `onChange` `valid` flag turns the Pay button on. Paying shows a short spinner (a
 * stand-in for your payment request) and then the confirmation.
 *
 * Out of the box the typed text is black; `inputStyle` only makes it readable in dark
 * mode, except the last four digits after the slide, which stay black (1.0.0).
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the order,
 * the card row and the Pay button (in the footer) above it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { KeyboardController } from 'react-native-keyboard-controller';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LiteCreditCardInput, type CreditCardFormData } from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, IconTile, Text, spacing, useColors } from '@/design-system';

const ORDER = [
  { name: 'Iced matcha latte', price: '$7.00' },
  { name: 'Yuzu shortbread', price: '$5.50' },
];

type Step = 'card' | 'paying' | 'paid';

export function CheckoutDemo() {
  const colors = useColors();
  const [form, setForm] = useState<CreditCardFormData>();
  const [step, setStep] = useState<Step>('card');

  // Stand-in for the payment request.
  useEffect(() => {
    if (step !== 'paying') return;
    const timer = setTimeout(() => setStep('paid'), 1200);
    return () => clearTimeout(timer);
  }, [step]);

  function pay() {
    void KeyboardController.dismiss();
    setStep('paying');
  }

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={
        step === 'paid' ? null : (
          <Button
            label="Pay $12.50"
            fullWidth
            loading={step === 'paying'}
            disabled={!form?.valid}
            onPress={pay}
          />
        )
      }>
      <Card padding="lg" style={styles.gap}>
        <View style={styles.place}>
          <IconTile emoji="🍵" color={colors.surfaceMuted} size={44} />
          <View>
            <Text variant="bodyStrong">Plentea Matcha</Text>
            <Text variant="label" color="textSecondary">
              Pickup in 10 min · 60 Furman St
            </Text>
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        {ORDER.map((item) => (
          <View key={item.name} style={styles.line}>
            <Text>{item.name}</Text>
            <Text color="textSecondary">{item.price}</Text>
          </View>
        ))}
        <View style={styles.line}>
          <Text variant="bodyStrong">Total</Text>
          <Text variant="bodyStrong">$12.50</Text>
        </View>
      </Card>

      {step === 'paid' ? (
        <Animated.View entering={FadeIn.duration(300)}>
          <Card padding="xl" style={styles.paid}>
            <Text style={styles.check}>✅</Text>
            <Text variant="heading">Paid · see you soon</Text>
            <Text variant="label" color="textSecondary" align="center">
              Your matcha is being whisked. We’ll ping you when it’s ready.
            </Text>
          </Card>
        </Animated.View>
      ) : (
        <View style={styles.gapSm}>
          <Text variant="caption" color="textSecondary" style={styles.label}>
            PAY WITH CARD
          </Text>
          <Card padding="xs">
            <LiteCreditCardInput
              autoFocus
              onChange={setForm}
              inputStyle={{ color: colors.text }}
            />
          </Card>
        </View>
      )}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  gap: { gap: spacing.md },
  gapSm: { gap: spacing.sm },
  place: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  divider: { height: StyleSheet.hairlineWidth },
  line: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { paddingHorizontal: spacing.xs },
  paid: { alignItems: 'center', gap: spacing.sm },
  check: { fontSize: 40, lineHeight: 48 },
});
