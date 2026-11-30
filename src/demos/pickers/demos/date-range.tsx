/**
 * Pickers · Date range
 *
 * `mode` changes what `DatePicker` picks, and the type of `value` with it:
 * - `range`: two taps pick check-in and check-out, `{ start, end }`. `maxRangeDays`
 *   caps the length.
 * - `multiple`: any number of separate days, a `Date[]`.
 * - `range` with `presets`: chips that pick a whole range at once.
 *   `getRangePresets()` gives the usual Today, Last 7 days, This month…
 */
import { DatePicker, addDays, formatDate, getRangePresets } from '@elik56a/react-native-pickers';
import type { DateRange } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Mode = 'range' | 'multiple' | 'presets';

const OPTIONS = [
  { value: 'range', label: 'Range' },
  { value: 'multiple', label: 'Several days' },
  { value: 'presets', label: 'Presets' },
] as const satisfies readonly { value: Mode; label: string }[];

const PRESETS = getRangePresets();
// Open on the month a week from now, so late in a month the calendar isn't all past days.
const SOON = addDays(new Date(), 7);
const EMPTY: DateRange = { start: null, end: null };

function nights(range: DateRange) {
  if (!range.start || !range.end) return 0;
  return Math.round((+range.end - +range.start) / 864e5);
}

export function DateRangeDemo() {
  const [mode, setMode] = useState<Mode>('range');
  const [stay, setStay] = useState<DateRange>(EMPTY);
  const [days, setDays] = useState<Date[]>([]);
  const [report, setReport] = useState<DateRange>(EMPTY);

  const stayNights = nights(stay);
  const summary =
    mode === 'range'
      ? stay.start
        ? `${formatDate(stay.start)} → ${stay.end ? formatDate(stay.end) : 'Check-out'}${
            stayNights ? `  ·  ${stayNights} night${stayNights > 1 ? 's' : ''}` : ''
          }`
        : 'Pick check-in and check-out'
      : mode === 'multiple'
        ? days.length
          ? `${days.length} day${days.length > 1 ? 's' : ''} free for the trip`
          : 'Tap every day you’re free'
        : report.start && report.end
          ? `Memories from ${formatDate(report.start)} to ${formatDate(report.end)}`
          : 'Show memories from…';

  return (
    <DemoStage>
      <Showcase
        padding="md"
        below={<VariantBar value={mode} options={OPTIONS} onChange={setMode} />}>
        {mode === 'range' ? (
          <DatePicker
            mode="range"
            value={stay}
            onChange={setStay}
            minDate={new Date()}
            maxRangeDays={14}
            initialMonth={SOON}
          />
        ) : mode === 'multiple' ? (
          <DatePicker
            mode="multiple"
            value={days}
            onChange={setDays}
            minDate={new Date()}
            initialMonth={SOON}
          />
        ) : (
          <DatePicker
            mode="range"
            value={report}
            onChange={setReport}
            presets={PRESETS}
            maxDate={new Date()}
          />
        )}
        <Text color="textSecondary" align="center">
          {summary}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
