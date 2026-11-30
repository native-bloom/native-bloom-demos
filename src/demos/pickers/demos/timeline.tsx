/**
 * Pickers · Timeline
 *
 * `Timeline` draws events on an hour grid, like a calendar app's day view, with
 * overlapping events side by side and a line at the current time. `numberOfDays` shows up
 * to seven days next to each other, and swiping sideways pages through them. `startHour`
 * and `endHour` trim the grid.
 *
 * iOS (1.0.0): with more than one day, give the `dayHeader` slot a height and stretched
 * cells (`DAY_HEADER_FIX` below), or the weekday-and-date header collapses.
 */
import { Timeline } from '@elik56a/react-native-pickers';
import type { ScheduleEvent } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';
import { Card } from '@/design-system';

const TODAY = new Date();
const on = (days: number, hours: number, minutes = 0) =>
  new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days, hours, minutes);

const EVENTS: ScheduleEvent[] = [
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
    title: 'Design review',
    subtitle: 'Room 4',
    start: on(0, 9, 30),
    end: on(0, 11),
    color: '#7C3AED',
  },
  { id: '3', title: 'Lunch with Alex', start: on(0, 12, 30), end: on(0, 13, 30), color: '#E11D74' },
  { id: '4', title: 'Focus time', start: on(0, 14), end: on(0, 16), color: '#D97706' },
  { id: '5', title: 'Surf lesson', start: on(1, 8), end: on(1, 10), color: '#2563EB' },
  { id: '6', title: 'Ramen', start: on(1, 13), end: on(1, 14), color: '#DC2626' },
  { id: '7', title: 'Game night', start: on(2, 17), end: on(2, 20), color: '#D97706' },
  { id: '8', title: 'Bake', start: on(2, 10), end: on(2, 12), color: '#E11D74' },
];

// pickers 1.0.0 on iOS: the weekday-and-date header over several days collapses to a
// sliver (each cell is `flex: 1` inside a pressable with no height). A fixed header
// height with stretched cells gives them room.
const DAY_HEADER_FIX = { dayHeader: { alignItems: 'stretch', height: 44 } } as const;

type Days = '1' | '3';

const OPTIONS = [
  { value: '1', label: 'Day' },
  { value: '3', label: '3 days' },
] as const satisfies readonly { value: Days; label: string }[];

export function TimelineDemo() {
  const [days, setDays] = useState<Days>('1');

  return (
    <DemoStage
      align="top"
      footer={<VariantBar value={days} options={OPTIONS} onChange={setDays} />}>
      <Card padding={0} style={styles.card}>
        <View style={styles.clip}>
          <Timeline
            key={days}
            events={EVENTS}
            numberOfDays={days === '1' ? 1 : 3}
            startHour={7}
            endHour={22}
            initialScrollHour={8}
            style={styles.timeline}
            styles={DAY_HEADER_FIX}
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
