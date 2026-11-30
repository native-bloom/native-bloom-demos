/**
 * Pickers · Multi-column wheel
 *
 * `MultiWheelPicker` puts several wheels side by side under one selection band, the way
 * iOS shows time wheels. Each entry in `columns` is a wheel of its own (`items`, `value`,
 * `onChange`, `loop`, `flex` for its width); `itemHeight`, `visibleItems` and the look are
 * shared. Here three columns build one café order.
 */
import { MultiWheelPicker } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

const SIZES = ['Small', 'Medium', 'Large'];
const DRINKS = ['Matcha latte', 'Hojicha latte', 'Iced matcha', 'Chai latte', 'Flat white'];
const MILKS = ['Oat', 'Almond', 'Whole', 'Soy', 'Coconut'];

export function MultiWheelDemo() {
  const [size, setSize] = useState('Medium');
  const [drink, setDrink] = useState('Matcha latte');
  const [milk, setMilk] = useState('Oat');

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Text variant="caption" color="textSecondary" align="center">
          YOUR ORDER
        </Text>
        <MultiWheelPicker
          columns={[
            { key: 'size', items: SIZES, value: size, onChange: setSize, flex: 1 },
            { key: 'drink', items: DRINKS, value: drink, onChange: setDrink, flex: 1.4 },
            { key: 'milk', items: MILKS, value: milk, onChange: setMilk, loop: true, flex: 0.9 },
          ]}
        />
        <Text color="textSecondary" align="center">
          {size} {drink.toLowerCase()} with {milk.toLowerCase()} milk
        </Text>
      </Showcase>
    </DemoStage>
  );
}
