import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TreeView, type ExpandIconProps, type TreeViewRef } from 'react-native-tree-multi-select';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, HeaderButton, Screen, useColors } from '@/design-system';
import { FILTER_TREE, filterPlaces, useFilters } from './filters';

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

/**
 * A ticked city also reports its neighborhoods as ticked: keep only the top-most ticked ids
 * so the list screen shows "New York", not New York and each of its neighborhoods.
 */
function topMost(checked: string[]) {
  const set = new Set(checked);
  return checked.filter(
    (id) => !FILTER_TREE.some((city) => set.has(city.id) && city.children?.some((c) => c.id === id)),
  );
}

export default function FiltersScreen() {
  const router = useRouter();
  const colors = useColors();
  const { ids, setIds } = useFilters();
  const tree = useRef<TreeViewRef>(null);
  const [draft, setDraft] = useState(ids);
  const count = filterPlaces(draft).length;

  return (
    <Screen
      header={{
        title: 'Filters',
        right: (
          <HeaderButton icon="refresh" label="Clear" onPress={() => tree.current?.unselectAll()} />
        ),
      }}
      scroll={false}
      bleed>
      <DemoStage
        align="top"
        footer={
          <Button
            label={draft.length ? `Show ${count} places` : 'Show all places'}
            fullWidth
            onPress={() => {
              setIds(draft);
              router.back();
            }}
          />
        }>
        <Card padding="md">
          <View style={styles.tree}>
            <TreeView
              ref={tree}
              data={FILTER_TREE}
              preselectedIds={ids}
              preExpandedIds={['nyc', 'tokyo']}
              onCheck={(checked) => setDraft(topMost(checked))}
              ExpandCollapseIconComponent={Caret}
              checkBoxViewStyleProps={{
                checkboxProps: { color: colors.accent, uncheckedColor: colors.textTertiary },
                textProps: { style: { color: colors.text, fontSize: 17 }, numberOfLines: 1 },
              }}
            />
          </View>
        </Card>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tree: { height: 290 },
});
