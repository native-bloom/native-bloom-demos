/**
 * Tree Multi Select · Custom rows
 *
 * `CustomNodeRowComponent` replaces the whole row. It gets the `node` (with any extra
 * fields, like `emoji` here), its `level`, `checkedValue` (`true`, `false` or
 * `'indeterminate'`), `isExpanded`, and `onCheck` / `onExpand` to call. The tree still owns
 * selection, propagation, expansion and scrolling; the row only draws them. Indent by
 * `level` yourself: `indentationMultiplier`, the checkbox and caret props don't apply to
 * custom rows.
 *
 * Here a branch row opens and closes when tapped and shows how many places it holds; a
 * place row ticks when tapped. The circle on the right is the check.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { TreeView, type NodeRowProps, type TreeNode } from 'react-native-tree-multi-select';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { useColors } from '@/design-system';
import { PLACES } from '../data';

function countLeaves(node: TreeNode): number {
  return node.children ? node.children.reduce((n, child) => n + countLeaves(child), 0) : 1;
}

function PlaceRow({ node, level, checkedValue, isExpanded, onCheck, onExpand }: NodeRowProps) {
  const colors = useColors();
  const isBranch = !!node.children?.length;
  const on = checkedValue !== false;

  return (
    <Pressable
      onPress={isBranch ? onExpand : onCheck}
      style={({ pressed }) => [
        styles.row,
        { paddingLeft: 8 + level * 20, backgroundColor: pressed ? colors.surfaceMuted : 'transparent' },
      ]}>
      <View style={[styles.tile, { backgroundColor: colors.surfaceMuted }]}>
        <Text style={styles.emoji}>{node.emoji}</Text>
      </View>
      <View style={styles.text}>
        <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>
          {node.name}
        </Text>
        {isBranch ? (
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {countLeaves(node)} places
          </Text>
        ) : null}
      </View>
      {isBranch ? (
        <FontAwesome
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={12}
          color={colors.textTertiary}
          style={styles.chevron}
        />
      ) : null}
      <Pressable
        onPress={onCheck}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: checkedValue === 'indeterminate' ? 'mixed' : checkedValue }}
        style={[
          styles.check,
          on
            ? { backgroundColor: colors.inverse, borderColor: colors.inverse }
            : { borderColor: colors.border },
        ]}>
        {checkedValue === true ? (
          <FontAwesome name="check" size={12} color={colors.onInverse} />
        ) : checkedValue === 'indeterminate' ? (
          <View style={[styles.dash, { backgroundColor: colors.onInverse }]} />
        ) : null}
      </Pressable>
    </Pressable>
  );
}

export function CustomRowsDemo() {
  return (
    <DemoStage>
      <Showcase padding="sm">
        <View style={styles.tree}>
          <TreeView data={PLACES} preExpandedIds={['nyc']} CustomNodeRowComponent={PlaceRow} />
        </View>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tree: { height: 460 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingRight: 10,
    borderRadius: 14,
  },
  tile: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 20 },
  text: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, marginTop: 1 },
  chevron: { marginRight: 4 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dash: { width: 10, height: 2, borderRadius: 1 },
});
