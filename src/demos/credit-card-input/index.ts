import type { LibraryDefinition } from '../types';
import { AddPaymentMethodDemo } from './demos/add-payment-method';
import { CardFlipDemo } from './demos/card-flip';
import { CardInputDemo } from './demos/card-input';
import { CardViewDemo } from './demos/card-view';
import { CheckoutDemo } from './demos/checkout';
import { CustomCardArtDemo } from './demos/custom-card-art';
import { HeadlessFormDemo } from './demos/headless-form';
import { LiteCardInputDemo } from './demos/lite-card-input';
import { StyledInputDemo } from './demos/styled-input';
import { ValidationStatusDemo } from './demos/validation-status';

export const creditCardInput: LibraryDefinition = {
  slug: 'credit-card-input',
  name: 'Credit Card Input',
  packageName: 'react-native-credit-card-input',
  tagline: 'Card number, expiry and CVC fields with a card that flips.',
  description:
    'Credit card fields that format and validate as you type: a labelled form, a compact one-row version that slides from the number to expiry and CVC, and a drawn card that shows the issuer logo, highlights the field you are typing and flips for the CVC. The useCreditCardForm hook gives you the same formatting and validation for your own fields.',
  emoji: '💳',
  color: '#E8F0FF',
  category: 'Inputs',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/sbycrosz/react-native-credit-card-input',
      icon: 'github',
    },
    {
      label: 'Docs',
      url: 'https://github.com/sbycrosz/react-native-credit-card-input#readme',
      icon: 'docs',
    },
  ],
  install: ['react-native-credit-card-input'],
  setup:
    'None: pure JavaScript (card-validator and react-native-flip-card come with it). On Android with the old architecture, call UIManager.setLayoutAnimationEnabledExperimental(true) to animate LiteCreditCardInput.',
  demos: [
    {
      slug: 'card-input',
      title: 'Credit card input',
      emoji: '💳',
      level: 'basic',
      kind: 'showcase',
      description: 'The default card form: number, expiry and CVC, formatted as you type.',
      component: CardInputDemo,
    },
    {
      slug: 'lite-card-input',
      title: 'Lite card input',
      emoji: '➖',
      level: 'basic',
      kind: 'showcase',
      description: 'One compact row that slides from the card number to expiry and CVC.',
      component: LiteCardInputDemo,
    },
    {
      slug: 'card-view',
      title: 'Card view',
      emoji: '🪪',
      level: 'basic',
      kind: 'showcase',
      description: 'The drawn card with each issuer’s logo, and the CVC on the front for Amex.',
      component: CardViewDemo,
    },
    {
      slug: 'card-flip',
      title: 'Card that flips for CVC',
      emoji: '🔄',
      level: 'intermediate',
      kind: 'showcase',
      description: 'The card follows the form: it highlights the field you type and flips for the CVC.',
      component: CardFlipDemo,
    },
    {
      slug: 'validation-status',
      title: 'Live validation',
      emoji: '✅',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Each field reports incomplete, invalid or valid as you type, with the card brand.',
      component: ValidationStatusDemo,
    },
    {
      slug: 'styled-input',
      title: 'Custom card input',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'The card form restyled with your own labels, placeholders, fonts and colors.',
      component: StyledInputDemo,
    },
    {
      slug: 'custom-card-art',
      title: 'Custom card art',
      emoji: '🏄',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Your own front and back images and font on the drawn card.',
      component: CustomCardArtDemo,
    },
    {
      slug: 'headless-form',
      title: 'Headless card fields',
      emoji: '🧩',
      level: 'advanced',
      kind: 'showcase',
      description: 'Your own card fields, formatted and validated by the library’s hook.',
      component: HeadlessFormDemo,
    },
    {
      slug: 'add-payment-method',
      title: 'Add payment method',
      emoji: '➕',
      level: 'advanced',
      kind: 'scenario',
      description: 'A card preview over the form, with Save turning on once the card is valid.',
      component: AddPaymentMethodDemo,
    },
    {
      slug: 'checkout',
      title: 'Card checkout',
      emoji: '🍵',
      level: 'advanced',
      kind: 'scenario',
      description: 'Pay for a matcha order with the compact card row, then see it go through.',
      component: CheckoutDemo,
    },
    {
      slug: 'wallet-flow',
      title: 'Wallet with add card',
      emoji: '👛',
      level: 'advanced',
      kind: 'flow',
      description: 'Add a card on its own screen and come back to see it in your wallet.',
      href: '/flows/credit-card-input/wallet-flow',
    },
  ],
};
