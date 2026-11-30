/**
 * Pickers · Date and time
 *
 * `DateTimePicker` picks a day and a time in one `Date`. `display="wheel"` is one row of
 * wheels with Today, Tomorrow and weekday labels (the iOS default); `display="calendar"`
 * is a month calendar with the time under it, picked the way `timeDisplay` says.
 * `minDate` keeps both in the future.
 */
import { DateTimePicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Display = 'wheel' | 'calendar';

const OPTIONS = [
  { value: 'wheel', label: 'Wheels' },
  { value: 'calendar', label: 'Calendar' },
] as const satisfies readonly { value: Display; label: string }[];

function tomorrowAt(hours: number) {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(hours, 0, 0, 0);
  return date;
}

export function DateTimeDemo() {
  const [display, setDisplay] = useState<Display>('wheel');
  const [when, setWhen] = useState(() => tomorrowAt(10));

  return (
    <DemoStage avoidKeyboard>
      <Showcase
        padding="md"
        below={<VariantBar value={display} options={OPTIONS} onChange={setDisplay} />}>
        <DateTimePicker
          value={when}
          onChange={setWhen}
          display={display}
          timeDisplay="wheel"
          minuteInterval={15}
          minDate={new Date()}
        />
        <Text color="textSecondary" align="center">
          Remind me{' '}
          {when.toLocaleString([], {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          })}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
