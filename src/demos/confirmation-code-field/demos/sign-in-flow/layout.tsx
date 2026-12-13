/**
 * Confirmation Code Field · Sign in with email code
 *
 * Passwordless sign-in in three screens: enter your email, enter the 6-digit code from
 * your inbox, land on the welcome screen. The code screen is where the library works:
 * `CodeField` with `useBlurOnFulfill` (the keyboard closes on the last digit) and
 * `useClearByFocusCell` (tap a digit to fix it); a complete code is checked and replaces
 * the screen with the welcome screen, so Back doesn't return to the code. Any code passes
 * here, in place of your server check.
 *
 * In an app this layout is a route group's `_layout.tsx`. The screens are
 * `email-screen.tsx`, `code-screen.tsx` and `welcome-screen.tsx`.
 */
import { Stack } from 'expo-router';

import { DemoFlow } from '@/demos/_shared/flow';
import { useColors } from '@/design-system';

export default function SignInFlowLayout() {
  const colors = useColors();
  return (
    <DemoFlow library="confirmation-code-field">
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}
      />
    </DemoFlow>
  );
}
