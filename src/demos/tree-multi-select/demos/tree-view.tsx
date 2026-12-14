/**
 * Tree Multi Select · Tree view
 *
 * `TreeView` turns nested `{ id, name, children }` data into a checkbox tree. Tap a caret
 * to open a branch; tick a city and every place under it is ticked, tick one place and its
 * neighborhood and city show a partial tick. `onCheck(checkedIds, indeterminateIds)` reports
 * every change. `preExpandedIds` opens branches on mount.
 *
 * It renders a FlashList, so give its parent a fixed height. Out of the box the label and
 * caret are black: the text color (`checkBoxViewStyleProps.textProps`) and a caret in the
 * theme color (`ExpandCollapseIconComponent`, the same FontAwesome icon) only make it
 * readable in dark mode. The built-in checkbox only re-renders when its value changes, so
 * these props apply on mount.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TreeView, type ExpandIconProps, type TreeNode } from 'react-native-tree-multi-select';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text, useColors } from '@/design-system';
import { PLACES } from '../data';

function leafIds(nodes: TreeNode[]): string[] {
  return nodes.flatMap((node) => (node.children ? leafIds(node.children) : [node.id]));
}
const LEAVES = new Set(leafIds(PLACES));

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function TreeViewDemo() {
  const colors = useColors();
  const [count, setCount] = useState(0);

  return (
    <DemoStage>
      <Showcase
        padding="md"
        below={
          <Text variant="label" color="textSecondary" align="center">
            {count ? `${count} ${count === 1 ? 'place' : 'places'} selected` : 'Nothing selected yet'}
          </Text>
        }>
        <View style={styles.tree}>
          <TreeView
            data={PLACES}
            preExpandedIds={['nyc', 'tokyo']}
            onCheck={(checkedIds) => setCount(checkedIds.filter((id) => LEAVES.has(id)).length)}
            ExpandCollapseIconComponent={Caret}
            checkBoxViewStyleProps={{
              textProps: { style: { color: colors.text, fontSize: 16 }, numberOfLines: 1 },
            }}
          />
        </View>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tree: { height: 420 },
});
