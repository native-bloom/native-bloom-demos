import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { CreditCardView } from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Screen, Text, spacing } from '@/design-system';
import { maskedNumber, useWallet } from './wallet';

/** How much of each card shows above the next one: the strip with the issuer logo. */
const PEEK = 64;
const CARD_HEIGHT = 190;

export default function WalletScreen() {
  const router = useRouter();
  const { cards } = useWallet();

  return (
    <Screen header={{ title: 'Wallet with add card', back: false }} scroll={false} bleed>
      <DemoStage
        align="top"
        footer={
          <Button
            label="Add card"
            emoji="➕"
            fullWidth
            onPress={() => router.push('/flows/credit-card-input/wallet-flow/add')}
          />
        }>
        <Text variant="label" color="textSecondary" align="center">
          {cards.length} cards
        </Text>
        <View style={styles.stack}>
          {cards.map((card, index) => (
            <Animated.View
              key={card.id}
              entering={FadeInDown.springify()}
              layout={LinearTransition}
              style={[styles.card, index > 0 && styles.overlap]}>
              <CreditCardView
                type={card.type}
                number={maskedNumber(card)}
                expiry={card.expiry}
                name={card.name}
              />
            </Animated.View>
          ))}
        </View>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { alignItems: 'center', paddingTop: spacing.sm },
  // The library's cards all share one grey; a shadow along the top edge separates them.
  card: {
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -3 },
  },
  overlap: { marginTop: PEEK - CARD_HEIGHT },
});
