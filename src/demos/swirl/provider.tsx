import { useNavigation, type NativeStackNavigationOptions } from 'expo-router';
import { useEffect, type ReactNode } from 'react';

/**
 * Turns off the iOS 26 full-width back swipe while a swirl demo is open (the edge swipe
 * still works). The touch demos drag a finger across the swirl to move the pixel blob or
 * tilt the foil, and the full-width swipe would win that horizontal drag and pop the
 * screen. In an app, set `fullScreenGestureEnabled: false` on screens with draggable
 * swirls.
 */
export function SwirlProvider({ children }: { children: ReactNode }) {
  const navigation = useNavigation();

  useEffect(() => {
    const setOptions = (options: NativeStackNavigationOptions) => navigation.setOptions(options);
    setOptions({ fullScreenGestureEnabled: false });
    // The demo screen is reused by the next demo: hand the default back.
    return () => setOptions({ fullScreenGestureEnabled: undefined });
  }, [navigation]);

  return children;
}
