import { useRouter } from 'expo-router';

import { places } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Card, IconTile, ListRow, Screen, useColors } from '@/design-system';
import { PLACE_EMOJI } from './place-data';

export default function PlacesScreen() {
  const router = useRouter();
  const colors = useColors();

  return (
    <Screen header={{ title: 'Place details loading', back: false }} scroll={false} bleed>
      <DemoStage align="top">
        <Card padding={0}>
          {places.map((place, index) => (
            <ListRow
              key={place.id}
              divider={index > 0}
              leading={
                <IconTile emoji={PLACE_EMOJI[place.id]} color={colors.surfaceMuted} size={44} />
              }
              title={place.name}
              subtitle={`${place.kind} · ★ ${place.rating}`}
              chevron
              onPress={() =>
                router.push({
                  pathname: '/flows/fast-shimmer/place-detail-flow/place',
                  params: { id: place.id },
                })
              }
            />
          ))}
        </Card>
      </DemoStage>
    </Screen>
  );
}
