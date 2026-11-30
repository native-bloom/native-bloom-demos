/**
 * Pickers · Amount field
 *
 * `AmountField` is a money input that formats as you type, with the currency's symbol,
 * decimal places and grouping. `variant="large"` is the big centred amount of a payment
 * screen, and `showCurrencyPicker` adds a flag button that opens a searchable currency
 * list. The value is a plain number (or `null`), so store it as you like.
 *
 * iOS (1.0.0): the large amount can't be tapped into focus, because its real input is
 * fully transparent and iOS skips transparent views when it routes taps. The Pressable
 * around it re-mounts the field with `autoFocus` (its `key` changes), which opens the
 * keyboard; the amount is kept since it's controlled. The currency button still works.
 */
import { AmountField } from '@elik56a/react-native-pickers';
import type { CurrencyCode } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Button, Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

export function AmountFieldDemo() {
  const [amount, setAmount] = useState<number | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [focusKey, setFocusKey] = useState(0);

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={<Button label="Send to Alex" fullWidth disabled={!amount} onPress={() => {}} />}>
      <View style={styles.to}>
        <Avatar name="Alex Smith" size={56} />
        <Text variant="heading">Alex Smith</Text>
        <Text variant="label" color="textSecondary">
          Matcha and cookies 🍵
        </Text>
      </View>
      <Pressable accessible={false} onPress={() => setFocusKey((key) => key + 1)}>
        <AmountField
          sheet={SEARCH_SHEET}
          key={focusKey}
          variant="large"
          autoFocus
          value={amount}
          onChange={setAmount}
          currency={currency}
          onCurrencyChange={setCurrency}
          showCurrencyPicker
          preferred={['USD', 'EUR', 'GBP', 'JPY']}
        />
      </Pressable>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  to: { alignItems: 'center', gap: 4, marginTop: 8 },
});
