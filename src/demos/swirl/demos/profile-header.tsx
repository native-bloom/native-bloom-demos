/**
 * Swirl · Profile header
 *
 * A profile screen with a `SwirlBackground` as its header: the `fluted` preset (ribbed
 * glass over the paint) in the `synth` palette. The swirl only paints its own box, so the
 * avatar overlaps the bottom edge with a negative margin and a ring in the screen's
 * background color, like a cover photo.
 */
import { StyleSheet, View } from 'react-native';
import { SwirlBackground } from 'react-native-swirl';

import { memories, people } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Card, IconTile, Text, useColors } from '@/design-system';

const STATS = [
  { value: '128', label: 'Friends' },
  { value: '42', label: 'Memories' },
  { value: '9', label: 'Places' },
];

export function ProfileHeaderDemo() {
  const colors = useColors();
  const sam = people[0]!;

  return (
    <DemoStage align="top">
      <SwirlBackground preset="fluted" palette="synth" style={styles.header} />

      <View style={styles.identity}>
        <View style={[styles.avatarRing, { backgroundColor: colors.canvas }]}>
          <Avatar name={sam.name} size={88} />
        </View>
        <Text variant="title">{sam.name}</Text>
        <Text variant="label" color="textSecondary">
          {sam.handle} · Matcha hunter in Brooklyn
        </Text>
      </View>

      <View style={styles.stats}>
        {STATS.map((s) => (
          <View key={s.label} style={styles.stat}>
            <Text variant="heading">{s.value}</Text>
            <Text variant="caption" color="textSecondary">
              {s.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.list}>
        {[memories[4]!, memories[3]!].map((m) => (
          <Card key={m.id} style={styles.memory}>
            <IconTile emoji={m.emoji} color={m.color} />
            <View style={styles.memoryText}>
              <Text variant="bodyStrong" numberOfLines={1}>
                {m.title}
              </Text>
              <Text variant="label" color="textSecondary">
                {m.category} · {m.ago}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 170,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  identity: { alignItems: 'center', marginTop: -72, gap: 4 },
  avatarRing: { padding: 5, borderRadius: 60, marginBottom: 6 },
  stats: { flexDirection: 'row', justifyContent: 'center', gap: 40 },
  stat: { alignItems: 'center' },
  list: { gap: 12 },
  memory: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  memoryText: { flex: 1, gap: 2 },
});
