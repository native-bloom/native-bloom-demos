/**
 * Details the place screen "loads". In an app they come from your places API; the list
 * screen already has the name, kind and rating from the fixtures.
 */
import { stickerArt, type StickerArt } from '@/demos/_shared/fixtures';

export const PLACE_EMOJI: Record<string, string> = {
  plentea: '🍵',
  kettl: '🫖',
  neighbors: '☕️',
};

export const PLACE_DETAILS: Record<string, { art: StickerArt; notes: string; hours: string }> = {
  plentea: {
    art: stickerArt.cardSurf,
    notes:
      'Sam’s favourite iced matcha. Go early on weekends: the window seats by the pier fill up by ten.',
    hours: 'Open until 7 pm',
  },
  kettl: {
    art: stickerArt.cardDev,
    notes: 'Quiet tea house with a tasting flight. Alex recommends the hojicha soft serve.',
    hours: 'Open until 6 pm',
  },
  neighbors: {
    art: stickerArt.cardSkate,
    notes: 'Coffee and pastries right on the pier. Good spot to meet before a walk.',
    hours: 'Open until 5 pm',
  },
};
