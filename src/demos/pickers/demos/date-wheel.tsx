/**
 * Pickers · Birthday wheels
 *
 * `DateWheelPicker` picks a date on day, month and year wheels, in the column order of
 * the locale. `maxDate` stops the wheels at today, and a day that doesn't exist in the
 * month (31 February) is clamped for you. `monthFormat` switches between long, short and
 * numeric month names.
 */
import { DateWheelPicker, formatDate } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type MonthFormat = 'long' | 'short' | 'numeric';

const OPTIONS = [
  { value: 'long', label: 'November' },
  { value: 'short', label: 'Nov' },
  { value: 'numeric', label: '11' },
] as const satisfies readonly { value: MonthFormat; label: string }[];

export function DateWheelDemo() {
  const [birthday, setBirthday] = useState(() => new Date(1996, 4, 17));
  const [monthFormat, setMonthFormat] = useState<MonthFormat>('long');

  return (
    <DemoStage avoidKeyboard>
      <Showcase
        below={<VariantBar value={monthFormat} options={OPTIONS} onChange={setMonthFormat} />}>
        <Text variant="heading" align="center">
          When’s your birthday?
        </Text>
        <DateWheelPicker
          value={birthday}
          onChange={setBirthday}
          maxDate={new Date()}
          monthFormat={monthFormat}
        />
        <Text color="textSecondary" align="center">
          {formatDate(birthday, undefined, { dateStyle: 'long' })}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
