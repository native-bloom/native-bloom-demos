/**
 * Pickers · Theming
 *
 * `PickersProvider` themes every picker under it: `theme` overrides tokens (colors,
 * radius, spacing, fonts) on the light theme, `darkTheme` on the dark one, and
 * `colorScheme` forces one of them. Pass `darkTheme` whenever you change surfaces:
 * without it, `theme` is laid over the dark theme too. Providers nest, the innermost one
 * winning, so one screen or card can have its own look. Keep theme objects outside render (or memoize
 * them) so the merged theme isn't rebuilt on every render.
 */
import { DatePicker, PickersProvider, SelectPicker } from '@elik56a/react-native-pickers';
import type { DeepPartial, PickerTheme } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage, VariantBar } from '@/demos/_shared/stage';
import { Card, useTheme } from '@/design-system';

type Look = 'default' | 'matcha' | 'berry' | 'midnight';

const OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'matcha', label: 'Matcha' },
  { value: 'berry', label: 'Berry' },
  { value: 'midnight', label: 'Midnight' },
] as const satisfies readonly { value: Look; label: string }[];

const MATCHA: DeepPartial<PickerTheme> = {
  colors: {
    primary: '#3F7D3A',
    primaryMuted: 'rgba(63,125,58,0.14)',
    background: '#F6F8EE',
    surface: '#E9EEDB',
    border: '#DCE4C8',
    sheet: '#F6F8EE',
    text: '#1E2A16',
    textSecondary: '#66735A',
    textDisabled: '#B5BEA5',
    indicator: 'rgba(63,125,58,0.1)',
  },
  radius: { sm: 10, md: 14, lg: 18 },
};

const BERRY: DeepPartial<PickerTheme> = {
  colors: {
    primary: '#E11D74',
    primaryMuted: 'rgba(225,29,116,0.12)',
    background: '#FFF5F9',
    surface: '#FFE4EF',
    sheet: '#FFF5F9',
    border: '#FBCFE0',
    text: '#3B0A22',
    textSecondary: '#9D5A78',
    textDisabled: '#E2B6C9',
    indicator: 'rgba(225,29,116,0.08)',
  },
  radius: { sm: 4, md: 4, lg: 6 },
  typography: { weights: { bold: '800' } },
};

const MIDNIGHT: DeepPartial<PickerTheme> = {
  colors: {
    primary: '#A78BFA',
    onPrimary: '#140F2B',
    primaryMuted: 'rgba(167,139,250,0.2)',
    background: '#140F2B',
    surface: '#221A45',
    sheet: '#1A1436',
    border: '#2E2558',
    text: '#EDE9FE',
    textSecondary: '#A59BD0',
    textDisabled: '#4A4178',
    indicator: 'rgba(167,139,250,0.12)',
  },
};

// Dark versions for `darkTheme`: the same brand, on dark surfaces.
const MATCHA_DARK: DeepPartial<PickerTheme> = {
  colors: {
    primary: '#8BC34A',
    onPrimary: '#13200C',
    primaryMuted: 'rgba(139,195,74,0.18)',
    background: '#141B10',
    surface: '#1F2A18',
    sheet: '#18210F',
    border: '#2A3820',
    text: '#EEF5E6',
    textSecondary: '#9DAE8E',
    textDisabled: '#4A5A3E',
    indicator: 'rgba(139,195,74,0.12)',
  },
  radius: MATCHA.radius,
};

const BERRY_DARK: DeepPartial<PickerTheme> = {
  colors: {
    primary: '#FF5CA8',
    onPrimary: '#2A0517',
    primaryMuted: 'rgba(255,92,168,0.18)',
    background: '#1E0A14',
    surface: '#2E1220',
    sheet: '#250D1A',
    border: '#40192D',
    text: '#FFE8F2',
    textSecondary: '#C58AA6',
    textDisabled: '#5E3248',
    indicator: 'rgba(255,92,168,0.12)',
  },
  radius: BERRY.radius,
  typography: BERRY.typography,
};

// Midnight is dark on purpose, so it has no light version: `theme` alone is used in both.
const THEMES: Record<
  Exclude<Look, 'default'>,
  { light: DeepPartial<PickerTheme>; dark?: DeepPartial<PickerTheme> }
> = {
  matcha: { light: MATCHA, dark: MATCHA_DARK },
  berry: { light: BERRY, dark: BERRY_DARK },
  midnight: { light: MIDNIGHT },
};

/** The card behind the pickers takes the theme's `background`, as the pickers do. */
function cardColor(
  look: { light: DeepPartial<PickerTheme>; dark?: DeepPartial<PickerTheme> },
  scheme: 'light' | 'dark',
) {
  const theme = scheme === 'dark' && look.dark ? look.dark : look.light;
  return theme.colors?.background;
}

const CAFES = [
  { label: 'Plentea Matcha', value: 'plentea' },
  { label: 'Kettl Greenpoint', value: 'kettl' },
  { label: 'Neighbors Café', value: 'neighbors' },
];

export function ThemingDemo() {
  const [look, setLook] = useState<Look>('matcha');
  const [date, setDate] = useState<Date | null>(new Date());
  const [cafe, setCafe] = useState<string | null>('plentea');
  const { scheme } = useTheme();

  const pickers = (
    <View style={styles.stack}>
      <SelectPicker label="Café" options={CAFES} value={cafe} onChange={setCafe} />
      <DatePicker value={date} onChange={setDate} />
    </View>
  );

  return (
    <DemoStage
      align="top"
      footer={<VariantBar value={look} options={OPTIONS} onChange={setLook} />}>
      {look === 'default' ? (
        <Card padding="md">{pickers}</Card>
      ) : (
        <PickersProvider theme={THEMES[look].light} darkTheme={THEMES[look].dark}>
          <View style={[styles.card, { backgroundColor: cardColor(THEMES[look], scheme) }]}>
            {pickers}
          </View>
        </PickersProvider>
      )}
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 22, borderCurve: 'continuous', padding: 12, overflow: 'hidden' },
  stack: { gap: 12 },
});
