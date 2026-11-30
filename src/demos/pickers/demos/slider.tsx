/**
 * Pickers · Slider
 *
 * `Slider` is a JavaScript slider with one thumb or two. With `range` the value is
 * `[start, end]`. `marks` puts labelled dots on the track and `snapToMarks` makes them the
 * only stops. `onChange` fires when the finger lifts; `onValueChanging` fires on every
 * step, which is what the live label here uses.
 */
import { Slider } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { Text as RNText } from 'react-native';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Kind = 'single' | 'range' | 'marks';

const OPTIONS = [
  { value: 'single', label: 'Single' },
  { value: 'range', label: 'Range' },
  { value: 'marks', label: 'Marks' },
] as const satisfies readonly { value: Kind; label: string }[];

const RADIUS_MARKS = [1, 5, 10, 25].map((km) => ({ value: km, label: `${km} km` }));

export function SliderDemo() {
  const [kind, setKind] = useState<Kind>('single');
  const [volume, setVolume] = useState(40);
  const [budget, setBudget] = useState<[number, number]>([15, 45]);
  const [radius, setRadius] = useState(5);

  return (
    <DemoStage>
      <Showcase below={<VariantBar value={kind} options={OPTIONS} onChange={setKind} />}>
        {kind === 'single' ? (
          <>
            <Text variant="heading" align="center">
              Playlist volume {volume}
            </Text>
            <Slider
              value={volume}
              onValueChanging={setVolume}
              onChange={setVolume}
              minimumIcon={<RNText style={{ fontSize: 18 }}>🔈</RNText>}
              maximumIcon={<RNText style={{ fontSize: 18 }}>🔊</RNText>}
              accessibilityLabel="Volume"
            />
          </>
        ) : kind === 'range' ? (
          <>
            <Text variant="heading" align="center">
              Dinner budget ${budget[0]}–${budget[1]}
            </Text>
            <Slider
              range
              min={0}
              max={80}
              step={5}
              value={budget}
              onValueChanging={setBudget}
              onChange={setBudget}
              accessibilityLabel="Budget per person"
            />
          </>
        ) : (
          <>
            <Text variant="heading" align="center">
              Cafés within {radius} km
            </Text>
            <Slider
              min={1}
              max={25}
              marks={RADIUS_MARKS}
              snapToMarks
              value={radius}
              onValueChanging={setRadius}
              onChange={setRadius}
              accessibilityLabel="Search radius"
            />
          </>
        )}
      </Showcase>
    </DemoStage>
  );
}
