/**
 * Pickers · Expandable calendar
 *
 * `ExpandableCalendar` is a week strip that opens into the whole month: drag the handle
 * down (or tap it) to open, up to fold. Folded it pages by week, open by month, and the
 * chosen day stays in view either way. It takes `markedDates` like the calendar.
 * `onExpandedChange` reports the state, here shown above the list.
 */
import { ExpandableCalendar, addDays, toDateKey } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { memories } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Card, IconTile, Text } from '@/design-system';

const TODAY = new Date();

const MARKED = Object.fromEntries(
  [-9, -6, -2, 0, 2, 5, 11].map((offset) => [
    toDateKey(addDays(TODAY, offset)),
    { dots: ['#FF4F8B'] },
  ]),
);

export function ExpandableCalendarDemo() {
  const [day, setDay] = useState(TODAY);
  const [expanded, setExpanded] = useState(false);

  return (
    <DemoStage align="top">
      <Card padding="sm">
        <ExpandableCalendar
          value={day}
          onChange={setDay}
          expanded={expanded}
          onExpandedChange={setExpanded}
          markedDates={MARKED}
        />
      </Card>
      <Text variant="caption" color="textSecondary">
        {expanded ? 'MONTH VIEW' : 'WEEK VIEW'} ·{' '}
        {day
          .toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })
          .toUpperCase()}
      </Text>
      <View style={styles.list}>
        {memories.slice(0, 3).map((memory) => (
          <Card key={memory.id} style={styles.row}>
            <IconTile emoji={memory.emoji} color={memory.color} />
            <View style={styles.rowText}>
              <Text variant="bodyStrong" numberOfLines={1}>
                {memory.title}
              </Text>
              <Text variant="label" color="textSecondary">
                {memory.category}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1, gap: 2 },
});
