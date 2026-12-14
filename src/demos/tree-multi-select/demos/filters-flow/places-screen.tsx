import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, Chip, IconTile, ListRow, Screen, Text, spacing, useColors } from '@/design-system';
import { FILTER_TREE, filterPlaces, useFilters } from './filters';

function filterName(id: string) {
  for (const city of FILTER_TREE) {
    if (city.id === id) return city.name;
    const area = city.children?.find((child) => child.id === id);
    if (area) return area.name;
  }
  return id;
}

export default function PlacesScreen() {
  const router = useRouter();
  const colors = useColors();
  const { ids, setIds } = useFilters();
  const places = filterPlaces(ids);

  return (
    <Screen header={{ title: 'Place filters', back: false }} scroll={false} bleed>
      <DemoStage align="top">
        <View style={styles.toolbar}>
          <Text variant="label" color="textSecondary">
            {places.length} saved places
          </Text>
          <Button
            variant="soft"
            size="sm"
            emoji="🧭"
            label={ids.length ? `Filters · ${ids.length}` : 'Filters'}
            onPress={() => router.push('/flows/tree-multi-select/filters-flow/filters')}
          />
        </View>
        {ids.length ? (
          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
              {ids.map((id) => (
                <Chip key={id} size="sm" label={filterName(id)} selected />
              ))}
              <Chip size="sm" label="Clear" onPress={() => setIds([])} />
            </ScrollView>
          </View>
        ) : null}
        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          <Card padding={0}>
            {places.map((place, index) => (
              <Animated.View key={place.id} entering={FadeIn} layout={LinearTransition}>
                <ListRow
                  divider={index > 0}
                  leading={<IconTile emoji={place.emoji} color={colors.surfaceMuted} size={44} />}
                  title={place.name}
                  subtitle={[place.areaName, place.cityName].filter(Boolean).join(' · ')}
                />
              </Animated.View>
            ))}
          </Card>
        </ScrollView>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xs },
  list: { flex: 1 },
});
