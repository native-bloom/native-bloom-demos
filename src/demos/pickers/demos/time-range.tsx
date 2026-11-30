/**
 * Pickers · Time range
 *
 * `TimeRangePicker` picks a start and an end time, `{ start, end }`. Tap Start or End to
 * open its wheels; moving the start carries the end along so the length stays the same.
 * `minDuration` (in minutes) keeps them apart, and an end past midnight is allowed unless
 * `allowOvernight={false}`. `formatTimeRange` writes the range, with +1 for an overnight end.
 */
import { TimeRangePicker, formatTimeRange } from '@elik56a/react-native-pickers';
import type { TimeRange } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

function today(hours: number, minutes = 0) {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function TimeRangeDemo() {
  const [hours, setHours] = useState<TimeRange>(() => ({ start: today(18), end: today(21, 30) }));

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Text variant="heading" align="center">
          Game night at Leo’s
        </Text>
        <TimeRangePicker value={hours} onChange={setHours} minuteInterval={15} minDuration={30} />
        <Text color="textSecondary" align="center">
          {formatTimeRange(hours)}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
