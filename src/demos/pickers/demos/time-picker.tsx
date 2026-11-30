/**
 * Pickers · Time picker
 *
 * `TimePicker` takes and returns a `Date` (the day part is kept) and reads 12 or 24 hours
 * from the locale. `display` picks how the time is chosen: wheels (the iOS default), a
 * Material clock dial, fields to type into, or columns to tap (the web default). Here
 * `minuteInterval={5}` steps the minutes by five.
 */
import { TimePicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Display = 'wheel' | 'dial' | 'input' | 'list';

const OPTIONS = [
  { value: 'wheel', label: 'Wheels' },
  { value: 'dial', label: 'Dial' },
  { value: 'input', label: 'Typed' },
  { value: 'list', label: 'Columns' },
] as const satisfies readonly { value: Display; label: string }[];

function at(hours: number, minutes: number) {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function TimePickerDemo() {
  const [time, setTime] = useState(() => at(19, 30));
  const [display, setDisplay] = useState<Display>('wheel');

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={display} options={OPTIONS} onChange={setDisplay} />}>
        <TimePicker value={time} onChange={setTime} minuteInterval={5} display={display} />
        <Text color="textSecondary" align="center">
          Dinner at {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
