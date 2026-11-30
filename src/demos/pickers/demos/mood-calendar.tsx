/**
 * Pickers · Mood calendar
 *
 * `renderDay(state, theme)` replaces the content of every day cell while the calendar keeps
 * handling taps, swipes and paging. `state` says whether the day is selected, today,
 * outside the month or disabled, and `theme` hands you the picker's colors so the cell
 * follows light and dark. Here each past day shows the mood it was logged with, and the
 * selected day gets a ring.
 */
import { DatePicker, addDays, formatDate, toDateKey } from '@elik56a/react-native-pickers';
import type { DayState, PickerTheme } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as DSText } from '@/design-system';

const MOODS = ['😄', '🙂', '😌', '🥰', '😴', '🤩', '😐'];
const NOTES: Record<string, string> = {
  '😄': 'Matcha with Sam',
  '🙂': 'Quiet day at home',
  '😌': 'Morning surf',
  '🥰': 'Baked with Alex',
  '😴': 'Slept in',
  '🤩': 'Game night at Leo’s',
  '😐': 'Long day at work',
};

// One mood for each of the last 40 days, from a seeded random sequence (same every run).
const TODAY = new Date();
let seed = 11;
const LOG: Record<string, string> = Object.fromEntries(
  Array.from({ length: 40 }, (_, i) => {
    seed = (seed * 9301 + 49297) % 233280;
    return [toDateKey(addDays(TODAY, -i)), MOODS[Math.floor((seed / 233280) * MOODS.length)]!];
  }),
);

function renderDay(state: DayState, theme: PickerTheme) {
  const mood = LOG[toDateKey(state.date)];
  return (
    <View
      style={[
        styles.cell,
        state.selected && { borderColor: theme.colors.primary, borderWidth: 2 },
        state.outside && styles.outside,
      ]}>
      {mood && !state.disabled ? (
        <Text style={styles.mood}>{mood}</Text>
      ) : (
        <Text
          style={[
            styles.number,
            { color: state.disabled ? theme.colors.textDisabled : theme.colors.text },
          ]}>
          {state.date.getDate()}
        </Text>
      )}
    </View>
  );
}

export function MoodCalendarDemo() {
  const [date, setDate] = useState<Date | null>(TODAY);
  const mood = date ? LOG[toDateKey(date)] : undefined;

  return (
    <DemoStage>
      <Showcase padding="md">
        <DatePicker
          value={date}
          onChange={setDate}
          maxDate={TODAY}
          renderDay={renderDay}
          dayHeight={48}
        />
        <DSText color="textSecondary" align="center">
          {date && mood ? `${formatDate(date)} · ${mood} ${NOTES[mood]}` : 'No mood logged'}
        </DSText>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'transparent',
    borderWidth: 2,
  },
  outside: { opacity: 0.35 },
  mood: { fontSize: 24 },
  number: { fontSize: 15, fontWeight: '600' },
});
