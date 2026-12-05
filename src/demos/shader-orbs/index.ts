import type { LibraryDefinition } from '../types';
import { AssistantPickerDemo } from './demos/assistant-picker';
import { LiveParamsDemo } from './demos/live-params';
import { MoodsDemo } from './demos/moods';
import { OrbDemo } from './demos/orb';
import { OrbColorsDemo } from './demos/orb-colors';
import { OrbGalleryDemo } from './demos/orb-gallery';
import { TouchDemo } from './demos/touch';
import { VoiceAssistantDemo } from './demos/voice-assistant';
import { VoiceLevelDemo } from './demos/voice-level';
import { ShaderOrbsProvider } from './provider';

export const shaderOrbs: LibraryDefinition = {
  slug: 'shader-orbs',
  name: 'Shader Orbs',
  packageName: 'react-native-shader-orbs',
  tagline: '33 GPU shader orbs for voice and AI interfaces, drawn with WebGPU.',
  description:
    'Drop-in ray-marched orbs drawn on the GPU through WebGPU: 33 shaders, each with typed parameters and colors, three moods (idle, thinking, speaking) that ease into each other, microphone and voice levels, touch pulses, and adaptive quality. Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs; the shaders are licensed for non-commercial use with attribution.',
  emoji: '🔮',
  color: '#F1E8FF',
  category: 'Animations',
  links: [
    { label: 'Docs', url: 'https://react-native-shader-orbs.vercel.app', icon: 'docs' },
    { label: 'GitHub', url: 'https://github.com/msobkyy/react-native-shader-orbs', icon: 'github' },
  ],
  install: [
    'react-native-shader-orbs',
    'react-native-webgpu',
    'react-native-reanimated',
    'react-native-worklets',
  ],
  setup:
    'Add "react-native-webgpu" to the plugins in app.json and rebuild the dev build (no Expo Go). Alpha: the library is tested on Android only. The shaders are XorDev\'s, non-commercial with attribution: credit "Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs." Screens with horizontal sliders set `fullScreenGestureEnabled: false`.',
  Provider: ShaderOrbsProvider,
  demos: [
    {
      slug: 'orb',
      title: 'Shader orb',
      emoji: '🔮',
      level: 'basic',
      kind: 'showcase',
      description: 'One GPU orb glowing on a dark card, with a placeholder until it draws.',
      component: OrbDemo,
    },
    {
      slug: 'moods',
      title: 'Orb moods',
      emoji: '😌',
      level: 'basic',
      kind: 'showcase',
      description: 'Idle, thinking and speaking, easing into each other.',
      component: MoodsDemo,
    },
    {
      slug: 'orb-gallery',
      title: 'Orb gallery',
      emoji: '🖼️',
      level: 'basic',
      kind: 'showcase',
      description: 'All 33 orbs in a pager, six to a page, drawn sharp.',
      component: OrbGalleryDemo,
    },
    {
      slug: 'orb-colors',
      title: 'Orb colors',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A plasma globe in brand colors that glide into each other.',
      component: OrbColorsDemo,
    },
    {
      slug: 'touch',
      title: 'Touch pulse',
      emoji: '👆',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Tap to send a pulse, hold to make the orb swell.',
      component: TouchDemo,
    },
    {
      slug: 'voice-level',
      title: 'Voice level',
      emoji: '🎙️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A talking level drives the orb through the live API, with no re-renders.',
      component: VoiceLevelDemo,
    },
    {
      slug: 'live-params',
      title: 'Live parameters',
      emoji: '🎛️',
      level: 'advanced',
      kind: 'showcase',
      description: 'Sliders that reshape the orb every frame without re-rendering React.',
      extraPackages: ['@react-native-community/slider'],
      component: LiveParamsDemo,
    },
    {
      slug: 'voice-assistant',
      title: 'Voice assistant',
      emoji: '🤖',
      level: 'advanced',
      kind: 'scenario',
      chrome: 'none',
      description: 'A full-screen assistant that listens, thinks and answers.',
      component: VoiceAssistantDemo,
    },
    {
      slug: 'assistant-picker',
      title: 'Pick your assistant',
      emoji: '✨',
      level: 'advanced',
      kind: 'scenario',
      description: 'Onboarding that lets you choose your assistant’s look.',
      component: AssistantPickerDemo,
    },
  ],
};
