/**
 * Pickers · Split the bill
 *
 * A split screen from three pickers: a large `AmountField` for the total (with its
 * currency button), a chips `HorizontalList` for the tip and an inline multiple
 * `SelectList` for who was there. Each person's share is worked out from the plain number
 * `AmountField` returns and written with the currency's symbol and decimals from
 * `getCurrency`.
 *
 * `SelectList` renders a FlatList, so keep it out of a vertical ScrollView (this stage
 * doesn't scroll) or React Native warns about nested lists. Editing the amount opens the
 * keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the share
 * and the button above it while the friends card shrinks, and a tap outside closes it.
 *
 * iOS (1.0.0): the large amount can't be tapped into focus, because its real input is
 * fully transparent and iOS skips transparent views when it routes taps. The Pressable
 * around it re-mounts the field with `autoFocus` (its `key` changes), which opens the
 * keyboard; the amount is kept since it's controlled. The currency button still works.
 */
import {
  AmountField,
  HorizontalList,
  SelectList,
  getCurrency,
} from '@elik56a/react-native-pickers';
import type { CurrencyCode } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { people } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Button, Card, Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

const FRIENDS = people.map((person) => ({
  value: person.id,
  label: person.id === 'sam' ? 'You' : person.name,
  icon: <Avatar name={person.name} size={32} />,
}));

const TIPS = [0, 10, 15, 20].map((tip) => ({ label: tip ? `${tip}%` : 'No tip', value: tip }));

export function SplitBillDemo() {
  const [total, setTotal] = useState<number | null>(84);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [focusKey, setFocusKey] = useState(0);
  const [tip, setTip] = useState(15);
  const [who, setWho] = useState<string[]>(['sam', 'alex', 'leo']);

  const share = total && who.length ? (total * (1 + tip / 100)) / who.length : 0;
  // `getCurrency` gives the symbol AmountField shows ('$', '€') and the currency's decimals.
  const { symbol, decimals } = getCurrency(currency) ?? { symbol: currency, decimals: 2 };
  const money = `${symbol}${share.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={
        <Button
          label={share ? `Request ${money} each` : 'Request'}
          fullWidth
          disabled={!share || who.length < 2}
          onPress={() => {}}
        />
      }>
      <Text variant="caption" color="textSecondary" align="center">
        RAMEN AT ICHIRAN 🍜
      </Text>
      <Pressable accessible={false} onPress={() => setFocusKey((key) => key + 1)}>
        <AmountField
          sheet={SEARCH_SHEET}
          key={focusKey}
          autoFocus={focusKey > 0}
          variant="large"
          value={total}
          onChange={setTotal}
          currency={currency}
          onCurrencyChange={setCurrency}
          showCurrencyPicker
          preferred={['USD', 'EUR', 'GBP', 'JPY']}
        />
      </Pressable>
      {/* HorizontalList is a ScrollView, which shrinks by default: keep its height. */}
      <View style={styles.fixed}>
        <HorizontalList
          variant="chips"
          items={TIPS}
          value={tip}
          onChange={setTip}
          accessibilityLabel="Tip"
        />
      </View>
      {/* Shrinks while the keyboard is up; the list scrolls inside. */}
      <Card padding="sm" style={styles.shrink}>
        <SelectList
          multiple
          options={FRIENDS}
          value={who}
          onChange={setWho}
          style={styles.shrink}
        />
      </Card>
      <View style={styles.summary}>
        <Text variant="label" color="textSecondary">
          {who.length} {who.length === 1 ? 'person' : 'people'} · {tip}% tip
        </Text>
        <Text variant="heading">{money} each</Text>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  fixed: { flexShrink: 0 },
  summary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
