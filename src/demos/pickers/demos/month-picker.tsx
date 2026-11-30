/**
 * Pickers · Month picker
 *
 * `MonthPicker` picks a month and a year; its value is the first day of the month.
 * `display="wheel"` shows month and year wheels (iOS), `display="grid"` a grid of months
 * under the year (Material and web). `maxDate` stops it at this month.
 */
import { MonthPicker, formatMonthYear } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Display = 'wheel' | 'grid';

const OPTIONS = [
  { value: 'wheel', label: 'Wheels' },
  { value: 'grid', label: 'Grid' },
] as const satisfies readonly { value: Display; label: string }[];

export function MonthPickerDemo() {
  const [display, setDisplay] = useState<Display>('wheel');
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() - 1, 1);
  });

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={display} options={OPTIONS} onChange={setDisplay} />}>
        <Text variant="heading" align="center">
          Memories from
        </Text>
        <MonthPicker value={month} onChange={setMonth} display={display} maxDate={new Date()} />
        <Text color="textSecondary" align="center">
          42 memories in {formatMonthYear(month)}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
