/**
 * Tree Multi Select · Search the tree
 *
 * `ref.setSearchText(text, keys?)` filters the tree to the nodes whose fields match (by
 * default `name`), keeping their parents so each match shows where it lives. Searching
 * `kind` as well as `name` lets "beach" find every beach. `selectAllFiltered()` ticks only
 * what the search shows; `unselectAllFiltered()` clears it. Drag-and-drop is off while a
 * search is active, and clearing the search closes the tree back to its top level (3.0.7).
 *
 * The README recommends debouncing the call for big trees; this one is small, so it runs on
 * every keystroke. The text color and themed caret only make the defaults readable in dark
 * mode.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons. Keyboard: `DemoStage
 * avoidKeyboard` (react-native-keyboard-controller) keeps the card above it.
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

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, SearchField, Text, spacing, useColors } from '@/design-system';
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

export function SearchDemo() {
  const colors = useColors();
  const tree = useRef<TreeViewRef>(null);
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(0);

  function search(text: string) {
    setQuery(text);
    tree.current?.setSearchText(text, ['name', 'kind']);
  }

  return (
    <DemoStage avoidKeyboard align="top">
      <SearchField
        value={query}
        onChangeText={search}
        onClear={() => search('')}
        placeholder="Search places or “beach”"
      />
      <Card padding="md" style={styles.card}>
        <View style={styles.tree}>
          <TreeView
            ref={tree}
            data={PLACES}
            preExpandedIds={['nyc', 'tokyo']}
            onCheck={(checked) => setCount(checked.filter((id) => LEAVES.has(id)).length)}
            ExpandCollapseIconComponent={Caret}
            checkBoxViewStyleProps={{
              textProps: { style: { color: colors.text, fontSize: 16 }, numberOfLines: 1 },
            }}
          />
        </View>
      </Card>
      <View style={styles.actions}>
        <Text variant="label" color="textSecondary">
          {count} {count === 1 ? 'place' : 'places'} selected
        </Text>
        <View style={styles.buttons}>
          <Button
            variant="soft"
            size="sm"
            label="Clear results"
            disabled={!query}
            onPress={() => tree.current?.unselectAllFiltered()}
          />
          <Button
            size="sm"
            label="Select results"
            disabled={!query}
            onPress={() => tree.current?.selectAllFiltered()}
          />
        </View>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: { flexShrink: 1 },
  tree: { height: 320, flexShrink: 1 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  buttons: { flexDirection: 'row', gap: spacing.sm },
});
