/**
 * Credit Card Input · Custom card art
 *
 * `CreditCardView` takes `imageFront` and `imageBack` (any image source, drawn under the
 * card's text) and a `fontFamily` for the front. Make the images 300×190 (or 900×570 for
 * @3x) and keep the art away from where the text sits: the number across the middle, the
 * name and expiry along the bottom, the issuer logo top right, and on the back the stripe
 * and the CVC on the right. The text is always white, so use dark art.
 *
 * The library rounds the card's view but not its images, so `style` clips the card to the
 * same corners (`borderRadius` + `overflow: 'hidden'`).
 *
 * The card flips when `focusedField` is `'cvc'`; the chips below set it directly. The
 * images are the app's sticker art; use your own card design.
 */
import { useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { CreditCardView } from 'react-native-credit-card-input';

import { stickerArt } from '@/demos/_shared/fixtures';
import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';

const FONT = Platform.select({ ios: 'AvenirNext-DemiBold', default: 'sans-serif-medium' });

type Side = 'front' | 'back';

const OPTIONS: { value: Side; label: string; emoji: string }[] = [
  { value: 'front', label: 'Front', emoji: '🏄' },
  { value: 'back', label: 'Back', emoji: '🛹' },
];

export function CustomCardArtDemo() {
  const [side, setSide] = useState<Side>('front');

  return (
    <DemoStage>
      <Showcase padding="lg" below={<VariantBar value={side} options={OPTIONS} onChange={setSide} />}>
        <CreditCardView
          imageFront={stickerArt.paymentCardFront.dark}
          imageBack={stickerArt.paymentCardBack.dark}
          fontFamily={FONT}
          focusedField={side === 'back' ? 'cvc' : undefined}
          type="visa"
          number="4242 4242 4242 4242"
          expiry="08/29"
          cvc="123"
          name="Sam Lee"
          style={styles.card}
        />
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center', borderRadius: 10, overflow: 'hidden' },
});
