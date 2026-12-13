/**
 * Credit Card Input · Card view
 *
 * `CreditCardView` draws a 300×190 card from plain values: `number`, `expiry`, `name`,
 * `cvc` and `type` (the issuer, which picks the logo in the corner). It doesn't format
 * anything itself; pass values the way the input or `useCreditCardForm` hands them over.
 * Amex shows its four-digit CVC on the front; every other card keeps it on the back.
 *
 * The numbers below are the issuers' public test numbers.
 */
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { CreditCardView } from 'react-native-credit-card-input';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';

const CARDS = {
  visa: { type: 'visa', number: '4242 4242 4242 4242', cvc: '123' },
  mastercard: { type: 'mastercard', number: '5555 5555 5555 4444', cvc: '123' },
  amex: { type: 'american-express', number: '3782 822463 10005', cvc: '1234' },
  discover: { type: 'discover', number: '6011 1111 1111 1117', cvc: '123' },
  jcb: { type: 'jcb', number: '3530 1113 3330 0000', cvc: '123' },
  diners: { type: 'diners-club', number: '3056 930902 5904', cvc: '123' },
} as const;

type Issuer = keyof typeof CARDS;

const OPTIONS: { value: Issuer; label: string }[] = [
  { value: 'visa', label: 'Visa' },
  { value: 'mastercard', label: 'Mastercard' },
  { value: 'amex', label: 'Amex' },
  { value: 'discover', label: 'Discover' },
  { value: 'jcb', label: 'JCB' },
  { value: 'diners', label: 'Diners' },
];

export function CardViewDemo() {
  const [issuer, setIssuer] = useState<Issuer>('visa');
  const card = CARDS[issuer];

  return (
    <DemoStage>
      <Showcase
        padding="lg"
        below={<VariantBar value={issuer} options={OPTIONS} onChange={setIssuer} />}>
        <CreditCardView
          type={card.type}
          number={card.number}
          cvc={card.cvc}
          expiry="08/29"
          name="Sam Lee"
          style={styles.card}
        />
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center' },
});
