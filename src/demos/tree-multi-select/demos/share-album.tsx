/**
 * Tree Multi Select · Share with friends
 *
 * Sharing an album with whole circles or single friends: tick "Skate crew" and everyone in
 * it is picked, untick one person and the circle shows a partial tick. `onCheck` returns
 * every ticked id, circles included, so the button counts people only. `preselectedIds`
 * starts with Leo already in. Sharing is a stand-in; in an app send the people ids.
 *
 * The built-in checkbox takes the accent color through `checkBoxViewStyleProps.checkboxProps`,
 * and the label its text color.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { TreeView, type ExpandIconProps, type TreeNode } from 'react-native-tree-multi-select';

import { stickerArt } from '@/demos/_shared/fixtures';
import { Picture } from '@/demos/_shared/picture';
import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, Text, spacing, useColors } from '@/design-system';
import { CIRCLES } from '../data';

const PEOPLE = new Set(
  CIRCLES.flatMap((circle) => (circle.children ?? []).map((person: TreeNode) => person.id)),
);

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function ShareAlbumDemo() {
  const colors = useColors();
  const [people, setPeople] = useState(1);
  const [shared, setShared] = useState<number | null>(null);

  return (
    <DemoStage
      align="top"
      footer={
        shared ? (
          <Animated.View entering={FadeIn.duration(250)}>
            <Text variant="bodyStrong" color="success" align="center">
              Shared with {shared} {shared === 1 ? 'friend' : 'friends'} ✓
            </Text>
          </Animated.View>
        ) : (
          <Button
            label={people ? `Share with ${people} ${people === 1 ? 'friend' : 'friends'}` : 'Pick friends'}
            fullWidth
            disabled={!people}
            onPress={() => setShared(people)}
          />
        )
      }>
      <View style={styles.header}>
        <Picture art={stickerArt.cardSurf} style={styles.cover} />
        <View style={styles.headerText}>
          <Text variant="heading">Summer 2026</Text>
          <Text variant="label" color="textSecondary">
            24 memories · Rockaway, Lisbon
          </Text>
        </View>
      </View>
      <Card padding="md">
        <View style={styles.tree}>
          <TreeView
            data={CIRCLES}
            preselectedIds={['leo']}
            preExpandedIds={['family', 'skate', 'matcha']}
            onCheck={(checked) => {
              setPeople(checked.filter((id) => PEOPLE.has(id)).length);
              setShared(null);
            }}
            ExpandCollapseIconComponent={Caret}
            checkBoxViewStyleProps={{
              checkboxProps: { color: colors.accent, uncheckedColor: colors.textTertiary },
              textProps: { style: { color: colors.text, fontSize: 16 }, numberOfLines: 1 },
            }}
          />
        </View>
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  cover: { width: 64, height: 64, borderRadius: 16 },
  headerText: { flex: 1, gap: 2 },
  tree: { height: 400 },
});
