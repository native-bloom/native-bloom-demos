/**
 * Scene state shared by the two screens of the flow: the cards in the wallet. Only what a
 * wallet keeps after a card is added: issuer, last four digits, expiry and name. In an app
 * the full number goes to your payment provider, never into app state.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CreditCardFormValues } from 'react-native-credit-card-input';

export type WalletCard = {
  id: string;
  type: CreditCardFormValues['type'];
  last4: string;
  expiry: string;
  name: string;
};

const INITIAL: WalletCard[] = [
  { id: '1', type: 'mastercard', last4: '4444', expiry: '11/28', name: 'Sam Lee' },
  { id: '2', type: 'visa', last4: '4242', expiry: '08/29', name: 'Sam Lee' },
];

type WalletContextValue = {
  cards: WalletCard[];
  add: (card: Omit<WalletCard, 'id'>) => void;
};

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState(INITIAL);
  const value = useMemo<WalletContextValue>(
    () => ({
      cards,
      add: (card) => setCards((list) => [...list, { ...card, id: String(list.length + 1) }]),
    }),
    [cards],
  );
  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const value = useContext(WalletContext);
  if (!value) throw new Error('useWallet must be used inside WalletProvider');
  return value;
}

/** What the card view shows for a saved card: only the last four digits. */
export function maskedNumber(card: WalletCard) {
  return card.type === 'american-express'
    ? `•••• •••••• •${card.last4}`
    : `•••• •••• •••• ${card.last4}`;
}
