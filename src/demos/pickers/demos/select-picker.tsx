/**
 * Pickers · Select picker
 *
 * `SelectPicker` is a form field that opens its options in a bottom sheet on phones (a
 * dropdown on the web). It is always controlled: pass `value` and set it in `onChange`.
 * Each option can carry a `description` and an `icon`, and past eight options the sheet
 * gets a search field on its own. You don't manage the sheet's open state.
 */
import { SelectPicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Text } from 'react-native';

import { DemoStage, Showcase } from '@/demos/_shared/stage';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

const icon = (emoji: string) => <Text style={{ fontSize: 22 }}>{emoji}</Text>;

const CAFES = [
  { value: 'plentea', label: 'Plentea Matcha', description: 'Ceremonial matcha', icon: icon('🍵') },
  { value: 'kettl', label: 'Kettl Greenpoint', description: 'Hojicha and mochi', icon: icon('🫖') },
  { value: 'neighbors', label: 'Neighbors Café', description: 'Croissants at 8', icon: icon('🥐') },
  { value: 'blue-door', label: 'Blue Door Bakery', description: 'Cinnamon buns', icon: icon('🥯') },
  { value: 'sunny', label: 'Sunny Side', description: 'Pancakes all day', icon: icon('🥞') },
  { value: 'velvet', label: 'Velvet Cup', description: 'Oat flat whites', icon: icon('☕️') },
  { value: 'pier', label: 'Pier Gelato', description: 'Pistachio, always', icon: icon('🍨') },
  { value: 'roots', label: 'Roots Juice Bar', description: 'Green smoothies', icon: icon('🥤') },
  { value: 'mochi', label: 'Mochi House', description: 'Strawberry daifuku', icon: icon('🍡') },
  { value: 'crumbs', label: 'Crumbs & Co', description: 'Cookie dough cups', icon: icon('🍪') },
];

export function SelectPickerDemo() {
  const [cafe, setCafe] = useState<string | null>(null);

  return (
    <DemoStage>
      <Showcase>
        <SelectPicker
          sheet={SEARCH_SHEET}
          label="Meet Sam at"
          placeholder="Choose a café"
          options={CAFES}
          value={cafe}
          onChange={setCafe}
        />
      </Showcase>
    </DemoStage>
  );
}
