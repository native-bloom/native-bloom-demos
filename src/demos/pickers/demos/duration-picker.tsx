/**
 * Pickers · Duration picker
 *
 * `DurationPicker` picks a length of time; its value is in seconds. `display` switches
 * between labelled wheels (iOS), number boxes to type into (Material) and columns to tap
 * (web). `showHours={false}` lets the minutes count past 59, and `formatDuration` writes
 * the value back as "1 h 30 min".
 */
import { DurationPicker, formatDuration } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Display = 'wheel' | 'input' | 'list';

const OPTIONS = [
  { value: 'wheel', label: 'Wheels' },
  { value: 'input', label: 'Boxes' },
  { value: 'list', label: 'Columns' },
] as const satisfies readonly { value: Display; label: string }[];

export function DurationPickerDemo() {
  const [display, setDisplay] = useState<Display>('wheel');
  const [seconds, setSeconds] = useState(25 * 60);

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={display} options={OPTIONS} onChange={setDisplay} />}>
        <Text variant="caption" color="textSecondary" align="center">
          FOCUS TIMER
        </Text>
        <DurationPicker
          value={seconds}
          onChange={setSeconds}
          display={display}
          showSeconds
          max={3 * 3600}
        />
        <Text color="textSecondary" align="center">
          {seconds ? `Focus for ${formatDuration(seconds)}` : 'Set a time'}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
