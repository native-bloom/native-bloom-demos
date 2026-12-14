/**
 * Tree Multi Select · Expand and collapse
 *
 * The tree's ref opens and closes branches from code: `expandAll()`, `collapseAll()`, and
 * `expandNodes(ids)` / `collapseNodes(ids)` for chosen ones. Expanding a deep node opens its
 * parents too, so `expandNodes(['shibuya'])` reveals Tokyo › Shibuya in one call.
 * `onExpand(expandedIds)` reports the open set after every change.
 *
 * The text color and themed caret only make the defaults readable in dark mode.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { TreeView, type ExpandIconProps, type TreeViewRef } from 'react-native-tree-multi-select';

import { DemoStage, Trigger, TriggerStack } from '@/demos/_shared/stage';
import { Card, useColors } from '@/design-system';
import { PLACES } from '../data';

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function ExpandCollapseDemo() {
  const colors = useColors();
  const tree = useRef<TreeViewRef>(null);

  return (
    <DemoStage align="top">
      <Card padding="md">
        <View style={styles.tree}>
          <TreeView
            ref={tree}
            data={PLACES}
            ExpandCollapseIconComponent={Caret}
            checkBoxViewStyleProps={{
              textProps: { style: { color: colors.text, fontSize: 16 }, numberOfLines: 1 },
            }}
          />
        </View>
      </Card>
      <TriggerStack>
        <Trigger emoji="📂" label="Expand all" onPress={() => tree.current?.expandAll()} />
        <Trigger emoji="📁" label="Collapse all" onPress={() => tree.current?.collapseAll()} />
        <Trigger
          emoji="🚦"
          label="Open Shibuya"
          onPress={() => tree.current?.expandNodes(['shibuya'])}
        />
      </TriggerStack>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tree: { height: 400 },
});
