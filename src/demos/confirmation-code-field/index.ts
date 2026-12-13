import type { LibraryDefinition } from '../types';
import { AnimatedCellsDemo } from './demos/animated-cells';
import { BlurOnFulfillDemo } from './demos/blur-on-fulfill';
import { CodeFieldDemo } from './demos/code-field';
import { CustomKeypadDemo } from './demos/custom-keypad';
import { FormattedDemo } from './demos/formatted';
import { MaskedCodeDemo } from './demos/masked-code';
import { ShowHideDemo } from './demos/show-hide';
import { TapToEditDemo } from './demos/tap-to-edit';
import { VariantsDemo } from './demos/variants';
import { VerifyPhoneDemo } from './demos/verify-phone';
import { WrongCodeDemo } from './demos/wrong-code';

export const confirmationCodeField: LibraryDefinition = {
  slug: 'confirmation-code-field',
  name: 'Confirmation Code Field',
  packageName: 'react-native-confirmation-code-field',
  tagline: 'One-time code inputs with cells you draw yourself.',
  description:
    'A code field built from one invisible TextInput stretched over cells you render: any look, from boxes and underlines to animated or masked cells, with SMS autofill on iOS and fast typing that never loses characters. Helpers add a blinking cursor, masking, tap-a-cell-to-edit and closing the keyboard when the code is complete.',
  emoji: '🔢',
  color: '#EAF7EE',
  category: 'Inputs',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/retyui/react-native-confirmation-code-field',
      icon: 'github',
    },
    {
      label: 'Docs',
      url: 'https://github.com/retyui/react-native-confirmation-code-field/blob/master/API.md',
      icon: 'docs',
    },
  ],
  install: ['react-native-confirmation-code-field'],
  setup: 'None: pure JavaScript. Needs React 19 and React Native 0.78 or newer (use 8.x for React 18).',
  demos: [
    {
      slug: 'code-field',
      title: 'Code field',
      emoji: '🔢',
      level: 'basic',
      kind: 'showcase',
      description: 'Six boxes with a blinking cursor in the one you type next.',
      component: CodeFieldDemo,
    },
    {
      slug: 'tap-to-edit',
      title: 'Tap a cell to edit',
      emoji: '👆',
      level: 'basic',
      kind: 'showcase',
      description: 'Tap any filled cell to cut the code back to it and type again from there.',
      component: TapToEditDemo,
    },
    {
      slug: 'blur-on-fulfill',
      title: 'Close keyboard when complete',
      emoji: '⌨️',
      level: 'basic',
      kind: 'showcase',
      description: 'The keyboard closes on the last digit and the code is checked.',
      component: BlurOnFulfillDemo,
    },
    {
      slug: 'variants',
      title: 'Code field variants',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Boxes, underlines, circles and filled pills, all from your own cells.',
      component: VariantsDemo,
    },
    {
      slug: 'masked-code',
      title: 'Masked code',
      emoji: '🙈',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Each digit shows for a moment, then turns into a dot.',
      component: MaskedCodeDemo,
    },
    {
      slug: 'show-hide',
      title: 'Show and hide code',
      emoji: '👀',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A button reveals or hides the code in place.',
      component: ShowHideDemo,
    },
    {
      slug: 'formatted',
      title: 'Formatted codes',
      emoji: '➖',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Separators inside the field: a 3–3 code and a letter invite code.',
      component: FormattedDemo,
    },
    {
      slug: 'animated-cells',
      title: 'Animated cells',
      emoji: '✨',
      level: 'advanced',
      kind: 'showcase',
      description: 'Cells fill with a spring as you type and the next one grows.',
      component: AnimatedCellsDemo,
    },
    {
      slug: 'wrong-code',
      title: 'Wrong code shake',
      emoji: '🫨',
      level: 'advanced',
      kind: 'showcase',
      description: 'A wrong code turns the cells red, shakes them and clears them.',
      component: WrongCodeDemo,
    },
    {
      slug: 'custom-keypad',
      title: 'PIN with custom keypad',
      emoji: '🔐',
      level: 'advanced',
      kind: 'scenario',
      description: 'An app-lock passcode typed on an in-app keypad instead of the keyboard.',
      component: CustomKeypadDemo,
    },
    {
      slug: 'verify-phone',
      title: 'Verify phone number',
      emoji: '📱',
      level: 'advanced',
      kind: 'scenario',
      description: 'Enter the texted code, with a resend countdown and an automatic check.',
      component: VerifyPhoneDemo,
    },
    {
      slug: 'sign-in-flow',
      title: 'Sign in with email code',
      emoji: '✉️',
      level: 'advanced',
      kind: 'flow',
      description: 'Send a code to your email, enter it, and land on the welcome screen.',
      href: '/flows/confirmation-code-field/sign-in-flow',
    },
  ],
};
