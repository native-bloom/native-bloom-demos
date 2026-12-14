import type { LibraryDefinition, ProviderComponent } from './types';
import { animatedGlow } from './animated-glow';
import { bottomSheet } from './bottom-sheet';
import { confirmationCodeField } from './confirmation-code-field';
import { creditCardInput } from './credit-card-input';
import { datetimepicker } from './datetimepicker';
import { enrichedMarkdown } from './enriched-markdown';
import { fastConfetti } from './fast-confetti';
import { fastShimmer } from './fast-shimmer';
import { giftedCharts } from './gifted-charts';
import { maskedView } from './masked-view';
import { picker } from './picker';
import { pickers } from './pickers';
import { pressto } from './pressto';
import { reactNativeGraph } from './react-native-graph';
import { reactNativeMaps } from './react-native-maps';
import { reanimatedColorPicker } from './reanimated-color-picker';
import { segmentedControl } from './segmented-control';
import { shaderOrbs } from './shader-orbs';
import { slider } from './slider';
import { sonnerNative } from './sonner-native';
import { sortables } from './sortables';
import { swirl } from './swirl';
import { trueSheet } from './true-sheet';
import { treeMultiSelect } from './tree-multi-select';

/**
 * Every library that ships demos. Add new libraries here; the home, library and
 * demo screens are generated from this list.
 */
export const libraries: readonly LibraryDefinition[] = [
  sonnerNative,
  datetimepicker,
  reactNativeGraph,
  reanimatedColorPicker,
  trueSheet,
  sortables,
  segmentedControl,
  maskedView,
  reactNativeMaps,
  picker,
  slider,
  fastConfetti,
  bottomSheet,
  pressto,
  enrichedMarkdown,
  giftedCharts,
  animatedGlow,
  swirl,
  pickers,
  shaderOrbs,
  creditCardInput,
  confirmationCodeField,
  fastShimmer,
  treeMultiSelect,
];

export const categories: readonly string[] = Array.from(new Set(libraries.map((l) => l.category)));

/** Root providers of all libraries, outermost first. Mounted around the navigator. */
export const rootProviders: readonly ProviderComponent[] = libraries.flatMap((l) =>
  l.RootProvider ? [l.RootProvider] : [],
);

export function getLibrary(slug: string | undefined): LibraryDefinition | undefined {
  return libraries.find((l) => l.slug === slug);
}

export function getDemo(librarySlug: string | undefined, demoSlug: string | undefined) {
  const library = getLibrary(librarySlug);
  const demo = library?.demos.find((d) => d.slug === demoSlug);
  return { library, demo };
}

export function totalDemoCount(): number {
  return libraries.reduce((n, l) => n + l.demos.length, 0);
}
