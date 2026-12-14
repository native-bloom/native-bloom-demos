/**
 * Tree Multi Select · Selection controls
 *
 * The tree's ref changes the selection from code: `selectAll()`, `unselectAll()`, and
 * `selectNodes(ids)` / `unselectNodes(ids)` for chosen ones. Selection still propagates, so
 * selecting every Brooklyn place half-ticks New York. `onCheck(checkedIds,
 * indeterminateIds)` fires after each call, which keeps the count in sync. Count only
 * leaves (`checkedIds` includes ticked parents too).
 *
 * The text color and themed caret only make the defaults readable in dark mode.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  TreeView,
  type ExpandIconProps,
  type TreeNode,
  type TreeViewRef,
} from 'react-native-tree-multi-select';

import { DemoStage, Trigger, TriggerStack } from '@/demos/_shared/stage';
import { Card, Text, useColors } from '@/design-system';
import { PLACES } from '../data';

function leafIds(nodes: TreeNode[]): string[] {
  return nodes.flatMap((node) => (node.children ? leafIds(node.children) : [node.id]));
}
const LEAVES = new Set(leafIds(PLACES));
const SAMS_FAVOURITES = ['plentea', 'kettl', 'hojicha', 'rockaway'];

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function SelectionControlsDemo() {
  const colors = useColors();
  const tree = useRef<TreeViewRef>(null);
  const [count, setCount] = useState(0);

  return (
    <DemoStage align="top">
      <Card padding="md">
        <Text variant="label" color="textSecondary" style={styles.count}>
          {count} of {LEAVES.size} places selected
        </Text>
        <View style={styles.tree}>
          <TreeView
            ref={tree}
            data={PLACES}
            preExpandedIds={['nyc', 'brooklyn', 'tokyo']}
            onCheck={(checked) => setCount(checked.filter((id) => LEAVES.has(id)).length)}
            ExpandCollapseIconComponent={Caret}
            checkBoxViewStyleProps={{
              textProps: { style: { color: colors.text, fontSize: 16 }, numberOfLines: 1 },
            }}
          />
        </View>
      </Card>
      <TriggerStack>
        <Trigger emoji="✅" label="Select all" onPress={() => tree.current?.selectAll()} />
        <Trigger emoji="🧹" label="Clear" onPress={() => tree.current?.unselectAll()} />
        <Trigger
          emoji="💚"
          label="Pick Sam’s favourites"
          onPress={() => {
            tree.current?.unselectAll();
            tree.current?.selectNodes(SAMS_FAVOURITES);
          }}
        />
      </TriggerStack>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  count: { marginBottom: 8, marginLeft: 4 },
  tree: { height: 360 },
});
