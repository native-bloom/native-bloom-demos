/**
 * Tree Multi Select · Organize albums
 *
 * Long-press a memory and drop it into another album; Undo puts it back. Albums take
 * children and memories don't (`canNodeHaveChildren`), and only memories move (`canDrag`).
 * The row is custom, with `dragHandleProps` spread on the whole row.
 *
 * Undo uses the ref: `onDragEnd` gets where the memory came from (`previousParentId`,
 * `previousIndex`), and `moveNode(id, targetId, position)` moves it back next to its old
 * neighbour (or into the empty album). The tree is uncontrolled here: `data` never changes,
 * because giving `TreeView` a different tree re-initializes it (expansion and checks reset);
 * read the current tree with `getTreeData()`.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  TreeView,
  type DragEndEvent,
  type MoveResult,
  type NodeRowProps,
  type TreeNode,
  type TreeViewRef,
} from 'react-native-tree-multi-select';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, Text as Label, spacing, useColors } from '@/design-system';
import { ALBUMS } from '../data';

function findNode(nodes: TreeNode[], id: string | null): TreeNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = node.children && findNode(node.children, id);
    if (found) return found;
  }
}

/** Move a node back to where a `MoveResult` says it came from. */
function undoMove(tree: TreeViewRef, move: MoveResult) {
  const data = tree.getTreeData();
  const parent = move.previousParentId === null ? null : findNode(data, move.previousParentId);
  const siblings = (parent ? parent.children ?? [] : data).filter(
    (node) => node.id !== move.draggedNodeId,
  );
  if (siblings.length === 0 && move.previousParentId !== null) {
    tree.moveNode(move.draggedNodeId, move.previousParentId, 'inside');
  } else if (move.previousIndex < siblings.length) {
    tree.moveNode(move.draggedNodeId, siblings[move.previousIndex].id, 'above');
  } else {
    tree.moveNode(move.draggedNodeId, siblings[siblings.length - 1].id, 'below');
  }
}

function AlbumRow({
  node,
  level,
  isExpanded,
  onExpand,
  isDraggedNode,
  isInvalidDropTarget,
  isDropTarget,
  dropPosition,
  dragHandleProps,
}: NodeRowProps) {
  const colors = useColors();
  const isAlbum = !!node.album;
  const receiving = isDropTarget && dropPosition === 'inside';

  return (
    <View {...dragHandleProps}>
      <Pressable
        onPress={onExpand}
        disabled={!isAlbum}
        style={[
          styles.row,
          {
            paddingLeft: 8 + level * 22,
            opacity: isDraggedNode ? 0.3 : isInvalidDropTarget ? 0.4 : 1,
            backgroundColor: receiving ? colors.accentSoft : 'transparent',
          },
        ]}>
        <View style={[styles.tile, { backgroundColor: colors.surfaceMuted }]}>
          <Text style={styles.emoji}>{node.emoji}</Text>
        </View>
        <View style={styles.text}>
          <Text
            numberOfLines={1}
            style={[styles.name, { color: colors.text }, isAlbum && styles.albumName]}>
            {node.name}
          </Text>
          {isAlbum ? (
            <Text style={[styles.meta, { color: colors.textSecondary }]}>
              {node.children?.length ?? 0} items
            </Text>
          ) : null}
        </View>
        {isAlbum ? (
          <FontAwesome
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={12}
            color={colors.textTertiary}
          />
        ) : null}
      </Pressable>
    </View>
  );
}

export function OrganizeAlbumsDemo() {
  const colors = useColors();
  const tree = useRef<TreeViewRef>(null);
  const [history, setHistory] = useState<MoveResult[]>([]);
  const [status, setStatus] = useState('Long-press a memory to move it');

  function onDragEnd(event: DragEndEvent) {
    setHistory((h) => [...h, event]);
    const data = tree.current?.getTreeData() ?? [];
    setStatus(
      `Moved ${findNode(data, event.draggedNodeId)?.name} to ${findNode(data, event.newParentId)?.name}`,
    );
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last || !tree.current) return;
    undoMove(tree.current, last);
    setHistory((h) => h.slice(0, -1));
    setStatus(`Put back in ${findNode(tree.current.getTreeData(), last.previousParentId)?.name}`);
  }

  return (
    <DemoStage align="top">
      <View style={styles.header}>
        <Label variant="title">Albums</Label>
        <Button
          variant="soft"
          size="sm"
          emoji="↩️"
          label="Undo"
          disabled={!history.length}
          onPress={undo}
        />
      </View>
      <Card padding="sm">
        <View style={styles.tree}>
          <TreeView
            ref={tree}
            data={ALBUMS}
            preExpandedIds={['summer', 'cooking', 'skating']}
            CustomNodeRowComponent={AlbumRow}
            dragAndDrop={{
              onDragEnd,
              canDrag: (node) => !node.album,
              canNodeHaveChildren: (node) => !!node.album,
              customizations: {
                dragOverlayStyleProps: { backgroundColor: colors.surface },
                dropIndicatorStyleProps: { lineColor: colors.accent },
              },
            }}
          />
        </View>
      </Card>
      <Label variant="label" color="textSecondary" align="center">
        {status}
      </Label>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  tree: { height: 470 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
    paddingRight: 12,
    borderRadius: 14,
  },
  tile: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 19 },
  text: { flex: 1 },
  name: { fontSize: 16 },
  albumName: { fontWeight: '700' },
  meta: { fontSize: 13, marginTop: 1 },
});
