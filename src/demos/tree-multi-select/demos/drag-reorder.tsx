/**
 * Tree Multi Select · Drag to reorder
 *
 * Passing `dragAndDrop` turns it on: long-press a row (400 ms), drag, and a line shows where
 * it will land, above or below a row as a sibling, or a highlight for inside a branch.
 * Hovering a closed branch opens it, and the list scrolls near its edges. `onDragEnd` gets a
 * small delta (`draggedNodeId`, `targetNodeId`, `position`, old and new parent); apply it to
 * your own state with the exported `moveTreeNode(data, draggedId, targetId, position)`.
 * `canNodeHaveChildren` keeps places from becoming folders.
 *
 * The overlay color, text color and themed caret only make the defaults readable in dark
 * mode.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  TreeView,
  moveTreeNode,
  type DragEndEvent,
  type ExpandIconProps,
  type TreeNode,
} from 'react-native-tree-multi-select';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text, useColors } from '@/design-system';
import { PLACES } from '../data';

function findName(nodes: TreeNode[], id: string | null): string | undefined {
  for (const node of nodes) {
    if (node.id === id) return node.name;
    const found = node.children && findName(node.children, id);
    if (found) return found;
  }
}

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function DragReorderDemo() {
  const colors = useColors();
  const [data, setData] = useState(PLACES);
  const [status, setStatus] = useState('Long-press a place to move it');

  function onDragEnd(event: DragEndEvent) {
    setData((prev) => moveTreeNode(prev, event.draggedNodeId, event.targetNodeId, event.position));
    const name = findName(data, event.draggedNodeId);
    const parent = event.newParentId ? findName(data, event.newParentId) : 'the top level';
    setStatus(`${name} moved to ${parent}`);
  }

  return (
    <DemoStage>
      <Showcase
        padding="md"
        below={
          <Text variant="label" color="textSecondary" align="center">
            {status}
          </Text>
        }>
        <View style={styles.tree}>
          <TreeView
            data={data}
            preExpandedIds={['nyc', 'brooklyn', 'queens']}
            dragAndDrop={{
              onDragEnd,
              // Only cities and neighborhoods take children; a place can't hold places.
              canNodeHaveChildren: (node) => !!node.children,
              customizations: { dragOverlayStyleProps: { backgroundColor: colors.surface } },
            }}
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
