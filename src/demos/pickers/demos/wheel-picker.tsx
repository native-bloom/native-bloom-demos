/**
 * Pickers · Wheel picker
 *
 * `WheelPicker` is an iOS-style scrolling wheel in plain JavaScript, so it looks and feels
 * the same on iOS and Android. Pass `items` (strings, numbers or `{ label, value }`),
 * `value` and `onChange`, which fires once the wheel settles. The variants switch the
 * wheel's shape: the default 3D cylinder, a sharper curve with `rotation` and `fadeTo`,
 * and `variant="flat"`. Tapping the selected row lets you type a value.
 */
import { WheelPicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

const GUESTS = Array.from({ length: 12 }, (_, i) => ({
  label: `${i + 1} ${i ? 'people' : 'person'}`,
  value: i + 1,
}));

type Shape = 'cylinder' | 'sharp' | 'flat';

const OPTIONS = [
  { value: 'cylinder', label: '3D' },
  { value: 'sharp', label: 'Sharp curve' },
  { value: 'flat', label: 'Flat' },
] as const satisfies readonly { value: Shape; label: string }[];

export function WheelPickerDemo() {
  const [guests, setGuests] = useState(4);
  const [shape, setShape] = useState<Shape>('cylinder');

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={shape} options={OPTIONS} onChange={setShape} />}>
        <Text variant="caption" color="textSecondary" align="center">
          TABLE AT PLENTEA MATCHA
        </Text>
        <WheelPicker
          items={GUESTS}
          value={guests}
          onChange={setGuests}
          variant={shape === 'flat' ? 'flat' : '3d'}
          rotation={shape === 'sharp' ? 32 : undefined}
          fadeTo={shape === 'sharp' ? 0.1 : undefined}
          accessibilityLabel="Party size"
        />
        <Text color="textSecondary" align="center">
          Booking for {guests}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
