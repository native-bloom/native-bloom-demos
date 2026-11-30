/**
 * Pickers · Marked dates
 *
 * `markedDates` decorates calendar days, keyed by `YYYY-MM-DD` (build keys with
 * `toDateKey`). Each day can get up to three colored `dots`, a small `label` under the
 * number (a price, a count), a `textColor`, or `disabled`. Here: plans with friends as
 * dots, and ticket prices for a matcha workshop, sold out on one day.
 */
import { DatePicker, addDays, formatDate, toDateKey } from '@elik56a/react-native-pickers';
import type { MarkedDate } from '@elik56a/react-native-pickers';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Kind = 'plans' | 'prices';

const OPTIONS = [
  { value: 'plans', label: 'Plans', emoji: '🗓️' },
  { value: 'prices', label: 'Prices', emoji: '🎟️' },
] as const satisfies readonly { value: Kind; label: string; emoji: string }[];

const FRIENDS = { sam: '#3478F6', alex: '#FF4F8B', leo: '#F59E0B' };

function marks(kind: Kind): Record<string, MarkedDate> {
  const today = new Date();
  const day = (offset: number) => toDateKey(addDays(today, offset));
  if (kind === 'plans') {
    return {
      [day(1)]: { dots: [FRIENDS.sam] },
      [day(3)]: { dots: [FRIENDS.sam, FRIENDS.alex, FRIENDS.leo] },
      [day(4)]: { dots: [FRIENDS.alex] },
      [day(8)]: { dots: [FRIENDS.leo, FRIENDS.sam] },
      [day(12)]: { dots: [FRIENDS.alex] },
    };
  }
  return {
    [day(1)]: { label: '$24' },
    [day(2)]: { label: '$24' },
    [day(5)]: { label: '$18', textColor: '#16A34A' },
    [day(6)]: { label: '$32' },
    [day(7)]: { label: 'Full', disabled: true },
    [day(9)]: { label: '$18', textColor: '#16A34A' },
  };
}

export function MarkedDatesDemo() {
  const [kind, setKind] = useState<Kind>('plans');
  const [date, setDate] = useState<Date | null>(null);
  const markedDates = useMemo(() => marks(kind), [kind]);

  return (
    <DemoStage>
      <Showcase
        padding="md"
        below={<VariantBar value={kind} options={OPTIONS} onChange={setKind} />}>
        <DatePicker
          value={date}
          onChange={setDate}
          markedDates={markedDates}
          minDate={new Date()}
          // The marks run over the next two weeks: open on the month most of them fall in.
          initialMonth={addDays(new Date(), 7)}
        />
        {kind === 'plans' ? (
          <View style={styles.legend}>
            {(['Sam', 'Alex', 'Leo'] as const).map((name) => (
              <View key={name} style={styles.legendItem}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: FRIENDS[name.toLowerCase() as keyof typeof FRIENDS] },
                  ]}
                />
                <Text variant="label" color="textSecondary">
                  {name}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <Text color="textSecondary" align="center">
            {date ? `Matcha workshop on ${formatDate(date)}` : 'Matcha workshop tickets'}
          </Text>
        )}
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
