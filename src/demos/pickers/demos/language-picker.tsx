/**
 * Pickers · Language picker
 *
 * `LanguagePicker` is a `SelectPicker` with the world's languages built in, each with the
 * flag of the country it's most spoken in (`flags` swaps one, such as `{ en: 'GB' }`).
 * `languages` limits the list to the ones your app speaks and `preferred` pins a few at
 * the top. The value is a code such as `'es'`.
 */
import { LanguagePicker } from '@elik56a/react-native-pickers';
import type { LanguageCode } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

const GREETINGS: Partial<Record<LanguageCode, string>> = {
  en: 'Welcome back, Sam',
  es: 'Bienvenido de nuevo, Sam',
  fr: 'Bon retour, Sam',
  de: 'Willkommen zurück, Sam',
  it: 'Bentornato, Sam',
  ja: 'おかえりなさい、Sam',
  ko: '다시 오신 것을 환영해요, Sam',
  'pt-BR': 'Bem-vindo de volta, Sam',
  he: 'ברוך שובך, Sam',
};

const SPOKEN = Object.keys(GREETINGS) as LanguageCode[];

export function LanguagePickerDemo() {
  const [language, setLanguage] = useState<LanguageCode | null>('en');

  return (
    <DemoStage>
      <Showcase>
        <Text variant="title" align="center">
          {(language && GREETINGS[language]) ?? GREETINGS.en}
        </Text>
        <LanguagePicker
          sheet={SEARCH_SHEET}
          label="App language"
          value={language}
          onChange={setLanguage}
          languages={SPOKEN}
          preferred={['en', 'es']}
          flags={{ en: 'US' }}
        />
      </Showcase>
    </DemoStage>
  );
}
