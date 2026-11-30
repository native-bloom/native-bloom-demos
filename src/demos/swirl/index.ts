import type { LibraryDefinition } from '../types';
import { BrandColorsDemo } from './demos/brand-colors';
import { EffectsDemo } from './demos/effects';
import { HoloCardDemo } from './demos/holo-card';
import { HoloFoilDemo } from './demos/holo-foil';
import { PaletteCycleDemo } from './demos/palette-cycle';
import { PalettesDemo } from './demos/palettes';
import { PixelBlobDemo } from './demos/pixel-blob';
import { ProfileHeaderDemo } from './demos/profile-header';
import { SwirlBackgroundDemo } from './demos/swirl-background';
import { SwirlTextDemo } from './demos/swirl-text';
import { WelcomeDemo } from './demos/welcome';
import { SwirlProvider } from './provider';

export const swirl: LibraryDefinition = {
  slug: 'swirl',
  name: 'Swirl',
  packageName: 'react-native-swirl',
  tagline: 'Animated swirling-paint shader backgrounds, drawn by Skia.',
  description:
    'Drop <SwirlBackground /> behind any header, card or screen for slowly swirling paint, rendered in a single Skia runtime-effect pass. Pick from eight palettes or pass your own colors, stack fluted glass, pixelation, CRT scanlines or holographic foil on top, and drive a pixel blob or the foil with touch.',
  emoji: '🌀',
  color: '#FFE8F3',
  category: 'Animations',
  links: [{ label: 'GitHub', url: 'https://github.com/yemirhan/react-native-swirl', icon: 'github' }],
  install: [
    'react-native-swirl',
    '@shopify/react-native-skia',
    'react-native-reanimated',
    'react-native-worklets',
  ],
  setup:
    'Follow the Skia and Reanimated setup. Touch demos also use react-native-gesture-handler (<GestureHandlerRootView /> at the root) and set `fullScreenGestureEnabled: false` on their screen so the iOS 26 back swipe does not steal horizontal drags.',
  Provider: SwirlProvider,
  demos: [
    {
      slug: 'swirl-background',
      title: 'Swirl background',
      emoji: '🌀',
      level: 'basic',
      kind: 'showcase',
      description: 'The default swirl behind a card, with text rendered on top.',
      component: SwirlBackgroundDemo,
    },
    {
      slug: 'palettes',
      title: 'Swirl palettes',
      emoji: '🎨',
      level: 'basic',
      kind: 'showcase',
      description: 'Five of the eight built-in palettes, picked by name.',
      component: PalettesDemo,
    },
    {
      slug: 'effects',
      title: 'Swirl effects',
      emoji: '🪟',
      level: 'basic',
      kind: 'showcase',
      description: 'Presets that stack pixelation, fluted glass, CRT scanlines or foil on the swirl.',
      component: EffectsDemo,
    },
    {
      slug: 'brand-colors',
      title: 'Brand colors',
      emoji: '🖌️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Three hex colors of your own turn the swirl into your brand.',
      component: BrandColorsDemo,
    },
    {
      slug: 'palette-cycle',
      title: 'Palette cycle',
      emoji: '🔁',
      level: 'intermediate',
      kind: 'showcase',
      description: 'The swirl drifts from palette to palette on its own.',
      component: PaletteCycleDemo,
    },
    {
      slug: 'pixel-blob',
      title: 'Touch pixel blob',
      emoji: '👆',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A pixelated blob follows your finger across the swirl.',
      extraPackages: ['react-native-gesture-handler'],
      component: PixelBlobDemo,
    },
    {
      slug: 'holo-foil',
      title: 'Holographic foil',
      emoji: '💿',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Rainbow foil, glitter or cracked ice that shifts as you drag.',
      extraPackages: ['react-native-gesture-handler'],
      component: HoloFoilDemo,
    },
    {
      slug: 'profile-header',
      title: 'Profile header',
      emoji: '🪪',
      level: 'advanced',
      kind: 'scenario',
      description: 'A swirl header behind a profile, with the avatar overlapping its edge.',
      component: ProfileHeaderDemo,
    },
    {
      slug: 'holo-card',
      title: 'Membership card',
      emoji: '💳',
      level: 'advanced',
      kind: 'scenario',
      description: 'A holographic member card that tilts in 3D as you drag it.',
      extraPackages: ['react-native-gesture-handler'],
      component: HoloCardDemo,
    },
    {
      slug: 'welcome',
      title: 'Welcome screen',
      emoji: '👋',
      level: 'advanced',
      kind: 'scenario',
      chrome: 'none',
      description: 'A full-screen swirl behind an onboarding screen.',
      component: WelcomeDemo,
    },
    {
      slug: 'swirl-text',
      title: 'Swirl-filled text',
      emoji: '🔤',
      level: 'advanced',
      kind: 'showcase',
      description: 'The raw swirl shader painted into big letters in your own Skia canvas.',
      component: SwirlTextDemo,
    },
  ],
};
