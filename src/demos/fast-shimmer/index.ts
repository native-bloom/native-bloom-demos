import type { LibraryDefinition } from '../types';
import { FeedLoadingDemo } from './demos/feed-loading';
import { PhotoGridLoadingDemo } from './demos/photo-grid-loading';
import { ShimmerAngleDemo } from './demos/shimmer-angle';
import { ShimmerColorsDemo } from './demos/shimmer-colors';
import { ShimmerEasingDemo } from './demos/shimmer-easing';
import { ShimmerSpeedDemo } from './demos/shimmer-speed';
import { ShimmerTextDemo } from './demos/shimmer-text';
import { ShimmerThemeDemo } from './demos/shimmer-theme';
import { ShineButtonDemo } from './demos/shine-button';
import { SkeletonCardDemo } from './demos/skeleton-card';
import { SkeletonLayoutsDemo } from './demos/skeleton-layouts';

export const fastShimmer: LibraryDefinition = {
  slug: 'fast-shimmer',
  name: 'Fast Shimmer',
  packageName: 'react-native-fast-shimmer',
  tagline: 'Shimmer placeholders that fill any shape, on one shared animation.',
  description:
    'Loading placeholders from Callstack: a Shimmer fills its parent, so any view (a circle, a line, a card) becomes a skeleton with a light band sweeping across it. Every shimmer under a ShimmerProvider runs on one Reanimated value, with per-shimmer colors, angle, easing and speed, and it respects Reduce Motion.',
  emoji: '✨',
  color: '#EEEEF1',
  category: 'Animations',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/callstack/react-native-fast-shimmer',
      icon: 'github',
    },
    {
      label: 'Docs',
      url: 'https://github.com/callstack/react-native-fast-shimmer#readme',
      icon: 'docs',
    },
  ],
  install: ['react-native-fast-shimmer', 'react-native-reanimated', 'react-native-svg'],
  setup:
    'Wrap the screens that show shimmers in <ShimmerProvider duration={…}>: a Shimmer without a provider above it never moves.',
  demos: [
    {
      slug: 'skeleton-card',
      title: 'Skeleton card',
      emoji: '🦴',
      level: 'basic',
      kind: 'showcase',
      description: 'A post card built from grey shapes, with the shimmer sweeping through.',
      component: SkeletonCardDemo,
    },
    {
      slug: 'shimmer-speed',
      title: 'Shimmer speed',
      emoji: '⏱️',
      level: 'basic',
      kind: 'showcase',
      description: 'A calm, default or quick shimmer, from the provider duration and speed.',
      component: ShimmerSpeedDemo,
    },
    {
      slug: 'shimmer-easing',
      title: 'Shimmer easing',
      emoji: '📈',
      level: 'basic',
      kind: 'showcase',
      description: 'Linear, ease and cubic shimmers side by side.',
      component: ShimmerEasingDemo,
    },
    {
      slug: 'shimmer-colors',
      title: 'Shimmer colors',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A white glint, a blue tint, warm gold and a soft dark band.',
      component: ShimmerColorsDemo,
    },
    {
      slug: 'shimmer-angle',
      title: 'Shimmer angle',
      emoji: '📐',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Straight, diagonal and narrow bands from the gradient start and end.',
      component: ShimmerAngleDemo,
    },
    {
      slug: 'shimmer-theme',
      title: 'Shimmer theme',
      emoji: '🌗',
      level: 'intermediate',
      kind: 'showcase',
      description: 'One provider config styles every shimmer and follows light and dark mode.',
      component: ShimmerThemeDemo,
    },
    {
      slug: 'skeleton-layouts',
      title: 'Skeleton layouts',
      emoji: '🧩',
      level: 'intermediate',
      kind: 'showcase',
      description: 'List rows, a photo grid, chat bubbles and a profile, all as skeletons.',
      component: SkeletonLayoutsDemo,
    },
    {
      slug: 'shimmer-text',
      title: 'Shimmering text',
      emoji: '💬',
      level: 'advanced',
      kind: 'showcase',
      description: 'A shine running through the letters of a “Writing your recap…” label.',
      extraPackages: ['@react-native-masked-view/masked-view'],
      component: ShimmerTextDemo,
    },
    {
      slug: 'shine-button',
      title: 'Shine button',
      emoji: '🌟',
      level: 'advanced',
      kind: 'showcase',
      description: 'A glint passing over an upgrade button to draw the eye.',
      component: ShineButtonDemo,
    },
    {
      slug: 'feed-loading',
      title: 'Feed loading',
      emoji: '📰',
      level: 'advanced',
      kind: 'scenario',
      description: 'The memories feed shimmers, then the real rows fade in.',
      component: FeedLoadingDemo,
    },
    {
      slug: 'photo-grid-loading',
      title: 'Photo grid loading',
      emoji: '🖼️',
      level: 'advanced',
      kind: 'scenario',
      description: 'Photos replace their skeletons one by one as they load.',
      component: PhotoGridLoadingDemo,
    },
    {
      slug: 'place-detail-flow',
      title: 'Place details loading',
      emoji: '🍵',
      level: 'advanced',
      kind: 'flow',
      description: 'Open a place and its details shimmer until they arrive.',
      href: '/flows/fast-shimmer/place-detail-flow',
    },
  ],
};
