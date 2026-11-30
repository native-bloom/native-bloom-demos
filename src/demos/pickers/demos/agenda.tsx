/**
 * Pickers · Agenda
 *
 * `Agenda` lists events day by day under dates that stick to the top as you scroll. Each
 * event is `{ id, title, start, end }`, with an optional `subtitle`, `color` and `allDay`.
 * Days with nothing on are skipped unless `showEmptyDays`. `onEventPress` reports a tap,
 * shown here in the line above.
 */
import { Agenda } from '@elik56a/react-native-pickers';
import type { ScheduleEvent } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Card, Text } from '@/design-system';

const TODAY = new Date();
const on = (days: number, hours: number, minutes = 0) =>
  new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days, hours, minutes);

const EVENTS: ScheduleEvent[] = [
  {
    id: '1',
    title: 'Matcha with Sam',
    subtitle: 'Plentea Matcha',
    start: on(0, 10),
    end: on(0, 11),
    color: '#16A34A',
  },
  {
    id: '2',
    title: 'Bake cookie dough',
    subtitle: 'Alex’s kitchen',
    start: on(0, 18, 30),
    end: on(0, 20),
    color: '#E11D74',
  },
  {
    id: '3',
    title: 'Beach trip',
    start: on(1, 0),
    end: on(2, 0),
    allDay: true,
    color: '#0EA5E9',
  },
  {
    id: '4',
    title: 'Surf lesson',
    subtitle: 'Rockaway Beach',
    start: on(1, 7),
    end: on(1, 9),
    color: '#2563EB',
  },
  {
    id: '5',
    title: 'Game night',
    subtitle: 'Leo’s place',
    start: on(3, 20),
    end: on(3, 23),
    color: '#D97706',
  },
  {
    id: '6',
    title: 'Ramen with Ryan',
    subtitle: 'Ichiran',
    start: on(4, 13),
    end: on(4, 14),
    color: '#DC2626',
  },
  {
    id: '7',
    title: 'Skate park',
    subtitle: 'Pier 62',
    start: on(5, 16),
    end: on(5, 18),
    color: '#7C3AED',
  },
  {
    id: '8',
    title: 'Festive treats',
    subtitle: 'Samsam’s',
    start: on(6, 15),
    end: on(6, 17),
    color: '#E11D74',
  },
];

export function AgendaDemo() {
  const [picked, setPicked] = useState<ScheduleEvent | null>(null);

  return (
    <DemoStage align="top">
      <Text variant="label" color="textSecondary">
        {picked ? `Opened “${picked.title}”` : 'Tap a plan to open it'}
      </Text>
      <Card padding={0} style={styles.card}>
        <View style={styles.clip}>
          <Agenda events={EVENTS} onEventPress={setPicked} style={styles.agenda} />
        </View>
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  clip: { flex: 1, borderRadius: 22, borderCurve: 'continuous', overflow: 'hidden' },
  agenda: { flex: 1 },
});
