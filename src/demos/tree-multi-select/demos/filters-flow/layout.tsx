/**
 * Tree Multi Select · Place filters
 *
 * A places list with a Filters screen behind it. The filter screen is a `TreeView` of cities
 * and their neighborhoods: tick a city to include all of it, or single neighborhoods. Its
 * button shows the live result count, and applying it goes back to a list filtered by
 * those ids. Reopening the screen starts from the applied filters (`preselectedIds`), and
 * "Clear" calls `unselectAll()` on the tree's ref.
 *
 * In an app this layout is a route group's `_layout.tsx`, with the filter ids in your store
 * or the URL. The screens are `places-screen.tsx` and `filters-screen.tsx`; the shared data
 * is in `filters.tsx`.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import { Stack } from 'expo-router';

import { DemoFlow } from '@/demos/_shared/flow';
import { useColors } from '@/design-system';
import { FiltersProvider } from './filters';

export default function FiltersFlowLayout() {
  const colors = useColors();
  return (
    <DemoFlow library="tree-multi-select">
      <FiltersProvider>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}
        />
      </FiltersProvider>
    </DemoFlow>
  );
}
