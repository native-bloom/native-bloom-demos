/**
 * Pickers · Star rating
 *
 * `Rating` picks a score by tapping or dragging across the stars. `step={0.5}` allows half
 * stars, and `readOnly` shows any fraction, such as an average, without taking touches.
 * `size`, `color` and `emptyColor` style the stars.
 */
import { Rating } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Kind = 'whole' | 'half' | 'average';

const OPTIONS = [
  { value: 'whole', label: 'Whole stars' },
  { value: 'half', label: 'Half stars' },
  { value: 'average', label: 'Read-only' },
] as const satisfies readonly { value: Kind; label: string }[];

const LABELS = ['Tap a star', 'Not great', 'Okay', 'Good', 'Great', 'Loved it'];

export function RatingDemo() {
  const [kind, setKind] = useState<Kind>('whole');
  const [stars, setStars] = useState(0);
  const [halves, setHalves] = useState(3.5);

  return (
    <DemoStage>
      <Showcase below={<VariantBar value={kind} options={OPTIONS} onChange={setKind} />}>
        <Text variant="heading" align="center">
          {kind === 'average' ? 'Plentea Matcha' : 'How was Plentea Matcha?'}
        </Text>
        {kind === 'whole' ? (
          <>
            <View style={styles.stars}>
              <Rating
                value={stars}
                onChange={setStars}
                size={40}
                accessibilityLabel="Your rating"
              />
            </View>
            <Text color="textSecondary" align="center">
              {LABELS[stars]}
            </Text>
          </>
        ) : kind === 'half' ? (
          <>
            <View style={styles.stars}>
              <Rating
                value={halves}
                onChange={setHalves}
                step={0.5}
                size={40}
                accessibilityLabel="Your rating"
              />
            </View>
            <Text color="textSecondary" align="center">
              {halves} of 5
            </Text>
          </>
        ) : (
          <>
            <View style={styles.stars}>
              <Rating value={4.7} readOnly size={28} accessibilityLabel="Average rating" />
            </View>
            <Text color="textSecondary" align="center">
              4.7 from 1,284 visits
            </Text>
          </>
        )}
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  stars: { alignItems: 'center' },
});
