/**
 * Fast Shimmer · Place details loading
 *
 * Opening a place pushes its screen right away and shows a skeleton of the details (hero
 * picture, name, rating, address, a few lines of notes) while they load, then fades the
 * real content in. The skeleton has the same shapes and spacing as the loaded screen, so
 * nothing moves when it swaps.
 *
 * The `ShimmerProvider` lives in this layout, around the navigator: every screen's
 * shimmers share one animation, and it only runs while some `Shimmer` is mounted. The
 * delay in `place-screen.tsx` stands in for your request.
 *
 * In an app this layout is a route group's `_layout.tsx`. The screens are
 * `places-screen.tsx` and `place-screen.tsx`.
 */
import { Stack } from 'expo-router';
import { ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoFlow } from '@/demos/_shared/flow';
import { useColors } from '@/design-system';

export default function PlaceDetailFlowLayout() {
  const colors = useColors();
  return (
    <DemoFlow library="fast-shimmer">
      <ShimmerProvider duration={1500}>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}
        />
      </ShimmerProvider>
    </DemoFlow>
  );
}
