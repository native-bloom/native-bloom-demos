/**
 * Pickers · Country picker
 *
 * `CountryPicker` is a `SelectPicker` with every country built in: flags, names,
 * native names and search by name or code. `preferred` pins a few at the top under
 * their own header, and `showDialCode` adds each country's calling code under its name.
 * The value is an ISO code such as `'US'`; `getCountry(code)` gives its name, native name,
 * flag and calling code, shown under the field.
 */
import { CountryPicker, getCountry } from '@elik56a/react-native-pickers';
import type { CountryCode } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

export function CountryPickerDemo() {
  const [country, setCountry] = useState<CountryCode | null>('US');
  const details = country ? getCountry(country) : undefined;

  return (
    <DemoStage>
      <Showcase>
        <CountryPicker
          sheet={SEARCH_SHEET}
          label="Where are you based?"
          value={country}
          onChange={setCountry}
          preferred={['US', 'GB', 'JP', 'FR']}
          showDialCode
        />
        <Text color="textSecondary" align="center">
          {details
            ? `${details.nativeName ?? details.name} · calling code ${details.dialCode}`
            : 'No country yet'}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
