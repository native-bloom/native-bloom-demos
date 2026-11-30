/**
 * Pickers · Week strip
 *
 * `WeekStrip` is one week of days in a row: tap a day, swipe or use the arrows to change
 * weeks. It takes the same `markedDates` as the calendar, so days with plans get dots.
 * Under it, the plans of the chosen day.
 */
import { WeekStrip, addDays, isSameDay, toDateKey } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, IconTile, Text } from '@/design-system';

const TODAY = new Date();

const PLANS = [
  { day: 0, emoji: '🍵', color: '#EEF6E2', title: 'Matcha with Sam', time: '10:00 AM' },
  { day: 0, emoji: '🧁', color: '#FFE4EC', title: 'Bake with Alex', time: '6:30 PM' },
  { day: 1, emoji: '🏄', color: '#E8F0FF', title: 'Surf at Rockaway', time: '7:00 AM' },
  { day: 3, emoji: '🎲', color: '#FFF1DB', title: 'Game night at Leo’s', time: '8:00 PM' },
  { day: 3, emoji: '🍜', color: '#EAF7EE', title: 'Ramen with Ryan', time: '1:00 PM' },
  { day: 5, emoji: '🛹', color: '#E8F0FF', title: 'Skate park', time: '4:00 PM' },
].map((plan) => ({ ...plan, date: addDays(TODAY, plan.day) }));

const MARKED = Object.fromEntries(
  PLANS.map((plan) => [toDateKey(plan.date), { dots: ['#3478F6'] }]),
);

export function WeekStripDemo() {
  const [day, setDay] = useState(TODAY);
  const plans = PLANS.filter((plan) => isSameDay(plan.date, day));

  return (
    <DemoStage align="top">
      <Card padding="sm">
        <WeekStrip value={day} onChange={setDay} markedDates={MARKED} />
      </Card>
      <View style={styles.list}>
        {plans.length ? (
          plans.map((plan) => (
            <Card key={plan.title} style={styles.plan}>
              <IconTile emoji={plan.emoji} color={plan.color} />
              <View style={styles.planText}>
                <Text variant="bodyStrong">{plan.title}</Text>
                <Text variant="label" color="textSecondary">
                  {plan.time}
                </Text>
              </View>
            </Card>
          ))
        ) : (
          <Text color="textSecondary" align="center">
            Nothing planned yet
          </Text>
        )}
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  planText: { flex: 1, gap: 2 },
});
