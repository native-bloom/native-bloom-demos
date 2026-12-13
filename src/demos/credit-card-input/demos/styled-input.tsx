/**
 * Credit Card Input · Custom card input
 *
 * `CreditCardInput` takes five styling props: `style` (the container), `labelStyle`,
 * `inputStyle` (all three fields), `placeholderColor`, plus `labels` and `placeholders`
 * for the copy. That is enough for very different looks: filled fields that follow the
 * app theme, a dark card, a brand-colored card and a playful one.
 *
 * Switching designs remounts the input (`key`), so the typed card is cleared. Every
 * look keeps the library's formatting and validation.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the form
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import { CreditCardInput, type CreditCardFormData } from 'react-native-credit-card-input';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useTheme } from '@/design-system';

type Design = {
  style: ViewStyle;
  labelStyle: TextStyle;
  inputStyle: TextStyle;
  placeholderColor: string;
  labels: { number: string; expiry: string; cvc: string };
  placeholders: { number: string; expiry: string; cvc: string };
};

const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

/** Filled fields, sentence-case labels; light and dark versions follow the app theme. */
function filled(scheme: 'light' | 'dark'): Design {
  const dark = scheme === 'dark';
  return {
    style: { padding: 20 },
    labelStyle: { fontSize: 13, fontWeight: '500', color: dark ? '#A1A1A8' : '#6E6E75' },
    inputStyle: {
      height: 48,
      marginTop: 6,
      paddingHorizontal: 14,
      borderRadius: 14,
      borderBottomWidth: 0,
      backgroundColor: dark ? '#222225' : '#EEEEF1',
      color: dark ? '#FFFFFF' : '#0B0B0D',
      fontSize: 17,
    },
    placeholderColor: dark ? '#6A6A72' : '#A3A3AA',
    labels: { number: 'Card number', expiry: 'Expiry date', cvc: 'Security code' },
    placeholders: { number: '0000 0000 0000 0000', expiry: 'MM/YY', cvc: '123' },
  };
}

const MIDNIGHT: Design = {
  style: { padding: 22, backgroundColor: '#141416' },
  labelStyle: { fontSize: 11, fontWeight: '600', letterSpacing: 1.5, color: '#8E8E96' },
  inputStyle: {
    height: 44,
    color: '#FFFFFF',
    fontFamily: MONO,
    fontSize: 18,
    borderBottomColor: '#3A3A40',
  },
  placeholderColor: '#4A4A52',
  labels: { number: 'CARD NUMBER', expiry: 'VALID THRU', cvc: 'CVV' },
  placeholders: { number: '•••• •••• •••• ••••', expiry: '••/••', cvc: '•••' },
};

const BRAND: Design = {
  style: { padding: 22, backgroundColor: '#3478F6' },
  labelStyle: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.75)' },
  inputStyle: {
    height: 44,
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    borderBottomColor: 'rgba(255,255,255,0.45)',
    borderBottomWidth: 2,
  },
  placeholderColor: 'rgba(255,255,255,0.45)',
  labels: { number: 'Card number', expiry: 'Expires', cvc: 'CVC' },
  placeholders: { number: '1234 5678 9012 3456', expiry: 'MM/YY', cvc: '123' },
};

const PLAYFUL: Design = {
  style: { padding: 20, backgroundColor: '#FFF4D6' },
  labelStyle: { fontSize: 15, fontWeight: '800', color: '#FF4F7B' },
  inputStyle: {
    height: 48,
    marginTop: 6,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#1A1A1A',
    borderBottomColor: '#1A1A1A',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    color: '#1A1A1A',
    fontSize: 17,
    fontWeight: '700',
  },
  placeholderColor: '#C9B98F',
  labels: { number: '💳 Card number', expiry: '📅 Expires', cvc: '🤫 Secret code' },
  placeholders: { number: 'The long one', expiry: 'MM/YY', cvc: 'On the back' },
};

type Look = 'filled' | 'midnight' | 'brand' | 'playful';

const OPTIONS: { value: Look; label: string; emoji: string }[] = [
  { value: 'filled', label: 'Filled', emoji: '🩶' },
  { value: 'midnight', label: 'Midnight', emoji: '🌙' },
  { value: 'brand', label: 'Brand', emoji: '💙' },
  { value: 'playful', label: 'Playful', emoji: '🌼' },
];

export function StyledInputDemo() {
  const { scheme } = useTheme();
  const [look, setLook] = useState<Look>('filled');
  const [, setForm] = useState<CreditCardFormData>();
  const design = { filled: filled(scheme), midnight: MIDNIGHT, brand: BRAND, playful: PLAYFUL }[
    look
  ];

  return (
    <DemoStage avoidKeyboard>
      <Showcase padding={0} below={<VariantBar value={look} options={OPTIONS} onChange={setLook} />}>
        <CreditCardInput key={look} autoFocus onChange={setForm} {...design} />
      </Showcase>
    </DemoStage>
  );
}
