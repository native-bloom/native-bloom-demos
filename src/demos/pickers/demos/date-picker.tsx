/**
 * Pickers · Date picker
 *
 * `DatePicker` is a month calendar: swipe or tap the arrows to change months, tap the
 * title to jump by month and year. `value` is a `Date` or `null` (nothing picked yet), and
 * `formatDate` from the library writes the day for the locale. `minDate` and `maxDate`
 * limit the days (see the range demo).
 */
import { DatePicker, formatDate } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DemoStage>
      <Showcase padding="md">
        <DatePicker value={date} onChange={setDate} />
        <Text color="textSecondary" align="center">
          {date ? formatDate(date, undefined, { dateStyle: 'full' }) : 'Pick a day for the picnic'}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
