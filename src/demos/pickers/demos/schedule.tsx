/**
 * Pickers · Weekly schedule
 *
 * A planner screen from two pieces: a `WeekStrip` on top and a one-day `Timeline` under
 * it, both controlled by the same day. Tapping a day in the strip moves the timeline to
 * it, and swiping the timeline sideways (`onDateChange`) moves the strip. Tapping an empty
 * slot (`onSlotPress`) adds a plan there, snapped to the half hour.
 */
import { Timeline, WeekStrip, toDateKey } from '@elik56a/react-native-pickers';
import type { ScheduleEvent } from '@elik56a/react-native-pickers';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, Text } from '@/design-system';

const TODAY = new Date();
const on = (days: number, hours: number, minutes = 0) =>
  new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days, hours, minutes);

const START: ScheduleEvent[] = [
  {
    id: '1',
    title: 'Matcha with Sam',
    subtitle: 'Plentea',
    start: on(0, 9),
    end: on(0, 10),
    color: '#16A34A',
  },
  {
    id: '2',
    title: 'Lunch with Alex',
    subtitle: 'Neighbors Café',
    start: on(0, 12, 30),
    end: on(0, 13, 30),
    color: '#E11D74',
  },
  { id: '3', title: 'Skate park', start: on(0, 16), end: on(0, 17, 30), color: '#7C3AED' },
  {
    id: '4',
    title: 'Surf lesson',
    subtitle: 'Rockaway',
    start: on(1, 8),
    end: on(1, 10),
    color: '#2563EB',
  },
  {
    id: '5',
    title: 'Game night',
    subtitle: 'Leo’s place',
    start: on(2, 18),
    end: on(2, 21),
    color: '#D97706',
  },
  { id: '6', title: 'Ramen with Ryan', start: on(3, 13), end: on(3, 14), color: '#DC2626' },
];

export function ScheduleDemo() {
  const [day, setDay] = useState(TODAY);
  const [events, setEvents] = useState(START);

  const marked = useMemo(
    () =>
      Object.fromEntries(events.map((e) => [toDateKey(e.start), { dots: [e.color ?? '#3478F6'] }])),
    [events],
  );

  return (
    <DemoStage align="top">
      <Card padding="sm">
        <WeekStrip value={day} onChange={setDay} markedDates={marked} />
      </Card>
      <Text variant="caption" color="textSecondary" align="center">
        TAP AN EMPTY SLOT TO ADD A PLAN
      </Text>
      <Card padding={0} style={styles.card}>
        <View style={styles.clip}>
          <Timeline
            events={events}
            date={day}
            onDateChange={setDay}
            startHour={7}
            endHour={22}
            initialScrollHour={8}
            onSlotPress={({ start, end }) =>
              setEvents((list) => [
                ...list,
                { id: `new-${list.length}`, title: 'New plan', start, end, color: '#0EA5E9' },
              ])
            }
            style={styles.timeline}
          />
        </View>
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  clip: { flex: 1, borderRadius: 22, borderCurve: 'continuous', overflow: 'hidden' },
  timeline: { flex: 1 },
});
