/**
 * Tree Multi Select · Drag handle and rules
 *
 * In a custom row, spread `dragHandleProps` on one view and only that view starts a drag:
 * here the grip on the right, so the rest of the row stays free to tap and scroll. Rules
 * keep the tree valid: `canDrag` lets only people move, `canNodeHaveChildren` stops anyone
 * being dropped inside a person, `canDrop` keeps people inside circles (next to another
 * person or inside a circle, never at the top level), and `maxDepth: 1` caps the nesting.
 * While dragging, rows get `isDraggedNode` and `isInvalidDropTarget` to dim themselves.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  TreeView,
  moveTreeNode,
  type DragEndEvent,
  type NodeRowProps,
  type TreeNode,
} from 'react-native-tree-multi-select';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';
import { CIRCLES } from '../data';

function findName(nodes: TreeNode[], id: string | null): string | undefined {
  for (const node of nodes) {
    if (node.id === id) return node.name;
    const found = node.children && findName(node.children, id);
    if (found) return found;
  }
}

function PersonRow({
  node,
  level,
  isExpanded,
  onExpand,
  isDraggedNode,
  isInvalidDropTarget,
  dragHandleProps,
}: NodeRowProps) {
  const colors = useColors();
  const isCircle = !node.person;

  return (
    <View
      style={[
        styles.row,
        { paddingLeft: 8 + level * 24, opacity: isDraggedNode ? 0.3 : isInvalidDropTarget ? 0.4 : 1 },
      ]}>
      <Pressable onPress={onExpand} disabled={!isCircle} style={styles.main}>
        <View style={[styles.tile, { backgroundColor: colors.surfaceMuted }]}>
          <Text style={styles.emoji}>{node.emoji}</Text>
        </View>
        <Text
          numberOfLines={1}
          style={[styles.name, { color: colors.text }, isCircle && styles.circleName]}>
          {node.name}
        </Text>
        {isCircle ? (
          <FontAwesome
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={12}
            color={colors.textTertiary}
          />
        ) : null}
      </Pressable>
      {isCircle ? null : (
        <View {...dragHandleProps} style={styles.grip} accessibilityLabel={`Move ${node.name}`}>
          <FontAwesome name="bars" size={16} color={colors.textTertiary} />
        </View>
      )}
    </View>
  );
}

export function DragRulesDemo() {
  const colors = useColors();
  const [data, setData] = useState(CIRCLES);
  const [status, setStatus] = useState('Drag a friend by the grip');

  function onDragEnd(event: DragEndEvent) {
    setData((prev) => moveTreeNode(prev, event.draggedNodeId, event.targetNodeId, event.position));
    setStatus(
      `${findName(data, event.draggedNodeId)} joined ${findName(data, event.newParentId)}`,
    );
  }

  return (
    <DemoStage>
      <Showcase
        padding="sm"
        below={
          <Label variant="label" color="textSecondary" align="center">
            {status}
          </Label>
        }>
        <View style={styles.tree}>
          <TreeView
            data={data}
            preExpandedIds={['family', 'skate', 'matcha']}
            CustomNodeRowComponent={PersonRow}
            dragAndDrop={{
              onDragEnd,
              canDrag: (node) => !!node.person,
              canNodeHaveChildren: (node) => !node.person,
              // Next to another person, or inside a circle: never loose at the top level.
              canDrop: (_dragged, target, position) =>
                position === 'inside' ? !target.person : !!target.person,
              maxDepth: 1,
              customizations: {
                dragOverlayStyleProps: { backgroundColor: colors.surface },
                dropIndicatorStyleProps: { lineColor: colors.accent, highlightColor: colors.accentSoft },
              },
            }}
          />
        </View>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tree: { height: 470 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingRight: 4 },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  tile: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 18 },
  name: { fontSize: 16, flexShrink: 1 },
  circleName: { fontWeight: '700' },
  grip: { width: 44, height: 40, alignItems: 'center', justifyContent: 'center' },
});
