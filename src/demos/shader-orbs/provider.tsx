import { useNavigation, type NativeStackNavigationOptions } from 'expo-router';
import { useEffect, type ReactNode } from 'react';

/**
 * Turns off the iOS 26 full-width back swipe while a shader orbs demo is open (the edge
 * swipe still works). The live-parameters demo drags sliders sideways, and the full-width
 * swipe would win that drag and pop the screen. In an app, set
 * `fullScreenGestureEnabled: false` on screens with horizontal sliders.
 */
export function ShaderOrbsProvider({ children }: { children: ReactNode }) {
  const navigation = useNavigation();

  useEffect(() => {
    const setOptions = (options: NativeStackNavigationOptions) => navigation.setOptions(options);
    setOptions({ fullScreenGestureEnabled: false });
    // The demo screen is reused by the next demo: hand the default back.
    return () => setOptions({ fullScreenGestureEnabled: undefined });
  }, [navigation]);

  return children;
}
