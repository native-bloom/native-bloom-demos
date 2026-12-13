/**
 * Credit Card Input · Wallet with add card
 *
 * A wallet of saved cards, each drawn with `CreditCardView` and stacked so only the top
 * strip with the issuer logo shows, the newest one in full. "Add card" opens a screen with
 * a live card preview, a name field and `LiteCreditCardInput`; when the form is `valid`
 * and has a name, "Add to wallet" saves the issuer, last four digits and expiry, goes back,
 * and the new card slides into the stack.
 *
 * `LiteCreditCardInput` (1.0.0) draws the last four digits after its slide in black and
 * doesn't let `inputStyle` reach them, so they barely show in dark mode.
 *
 * In an app this layout is a route group's `_layout.tsx`, with the wallet state in your
 * store. The screens are `wallet-screen.tsx` and `add-card-screen.tsx`.
 */
import { Stack } from 'expo-router';

import { DemoFlow } from '@/demos/_shared/flow';
import { useColors } from '@/design-system';
import { WalletProvider } from './wallet';

export default function WalletFlowLayout() {
  const colors = useColors();
  return (
    <DemoFlow library="credit-card-input">
      <WalletProvider>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}
        />
      </WalletProvider>
    </DemoFlow>
  );
}
