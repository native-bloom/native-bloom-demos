import { useNavigation, type NativeStackNavigationOptions } from 'expo-router';
import { useEffect, type ReactNode } from 'react';

/**
 * Turns off the iOS 26 full-width back swipe while a pickers demo is open (the edge swipe
 * still works). Calendars, week strips and timelines page with a horizontal swipe, and
 * sliders and chip lists drag sideways; the full-width swipe would win those drags and pop
 * the screen. In an app, set `fullScreenGestureEnabled: false` on screens with them.
 *
 * Nothing else is needed: the pickers are plain JavaScript, follow `useColorScheme()` for
 * light and dark, and `PickersProvider` is optional.
 */
export function PickersDemoProvider({ children }: { children: ReactNode }) {
  const navigation = useNavigation();

  useEffect(() => {
    const setOptions = (options: NativeStackNavigationOptions) => navigation.setOptions(options);
    setOptions({ fullScreenGestureEnabled: false });
    // The demo screen is reused by the next demo: hand the default back.
    return () => setOptions({ fullScreenGestureEnabled: undefined });
  }, [navigation]);

  return children;
}
