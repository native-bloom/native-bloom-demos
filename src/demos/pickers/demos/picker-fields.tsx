/**
 * Pickers · Picker fields
 *
 * Every picker has a field version (`DatePickerField`, `TimePickerField`,
 * `WheelPickerField`, `DurationPickerField`, `ColorPickerField`, `EmojiPickerField`…) that
 * looks like `SelectPicker`'s field and opens the picker in a bottom sheet. The sheet keeps
 * a draft: scrolling changes nothing until Done calls `onConfirm`, and Cancel or a swipe
 * down throws the draft away. The field owns the open state and shows the confirmed value
 * formatted for the locale; `clearable` adds an ×.
 */
import {
  DatePickerField,
  DurationPickerField,
  EmojiPickerField,
  TimePickerField,
  WheelPickerField,
} from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage } from '@/demos/_shared/stage';
import { Card } from '@/design-system';

const GUESTS = Array.from({ length: 8 }, (_, i) => ({
  label: `${i + 1} ${i ? 'people' : 'person'}`,
  value: i + 1,
}));

export function PickerFieldsDemo() {
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | undefined>();
  const [length, setLength] = useState<number | undefined>(90 * 60);
  const [guests, setGuests] = useState<number | undefined>();
  const [emoji, setEmoji] = useState<string | undefined>('🍵');

  return (
    <DemoStage align="top" scroll>
      <Card style={{ gap: 16 }}>
        <EmojiPickerField label="Icon" value={emoji} onSelect={setEmoji} maxEmojiVersion={17} />
        <DatePickerField
          label="Day"
          placeholder="Pick a day"
          value={day}
          onConfirm={setDay}
          minDate={new Date()}
          clearable
          onClear={() => setDay(null)}
        />
        <TimePickerField
          label="Starts at"
          placeholder="Pick a time"
          value={time}
          onConfirm={setTime}
          minuteInterval={15}
        />
        <DurationPickerField
          label="How long"
          value={length}
          onConfirm={setLength}
          minuteInterval={15}
        />
        <WheelPickerField
          label="Table for"
          placeholder="How many?"
          items={GUESTS}
          value={guests}
          onConfirm={setGuests}
        />
      </Card>
    </DemoStage>
  );
}
