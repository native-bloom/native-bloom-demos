/**
 * Pickers · Phone field
 *
 * `PhoneField` is a phone number input with a country button: pick a country (or paste a
 * number from another) and the number formats as you type for that country. `value` is
 * the number in E.164 (`+14155550123`), and `onChange` also gets details such as whether
 * the number has as many digits as the country's numbers do (`valid`), used here to
 * enable the button. The E.164 value shows under the field.
 */
import { PhoneField } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Button, Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

export function PhoneFieldDemo() {
  const [phone, setPhone] = useState('');
  const [valid, setValid] = useState(false);

  return (
    <DemoStage
      avoidKeyboard
      align="top"
      footer={<Button label="Send code" fullWidth disabled={!valid} onPress={() => {}} />}>
      <Showcase>
        <Text variant="heading">What’s your number?</Text>
        <Text color="textSecondary">Friends can find you by it. We’ll text you a code.</Text>
        <PhoneField
          sheet={SEARCH_SHEET}
          label="Phone"
          defaultCountry="US"
          preferred={['US', 'GB', 'JP']}
          value={phone}
          onChange={(next, details) => {
            setPhone(next);
            setValid(details.valid);
          }}
          helperText={phone ? phone : undefined}
        />
      </Showcase>
    </DemoStage>
  );
}
