/**
 * Pickers · iOS, Material and web designs
 *
 * Every picker follows a design: `ios` on iPhone, `material` on Android and `web` in the
 * browser, picked for you by default. A design sets shapes and layout, never your
 * colors: here the field (label above, or outlined with a floating label), the calendar's
 * chosen day and the time picker (wheels, a clock dial, or columns). Set `design` on one
 * component, as here, or on `PickersProvider` to use one look on every platform.
 */
import { DatePickerField, TimePicker } from '@elik56a/react-native-pickers';
import type { Design } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';

const OPTIONS = [
  { value: 'ios', label: 'iOS' },
  { value: 'material', label: 'Material' },
  { value: 'web', label: 'Web' },
] as const satisfies readonly { value: Design; label: string }[];

function at(hours: number, minutes: number) {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function DesignsDemo() {
  const [design, setDesign] = useState<Design>('ios');
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState(() => at(10, 30));

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={<VariantBar value={design} options={OPTIONS} onChange={setDesign} />}>
      <Showcase>
        <DatePickerField
          design={design}
          label="Picnic day"
          placeholder="Pick a day"
          value={day}
          onConfirm={setDay}
        />
        <TimePicker design={design} value={time} onChange={setTime} minuteInterval={5} />
      </Showcase>
    </DemoStage>
  );
}
