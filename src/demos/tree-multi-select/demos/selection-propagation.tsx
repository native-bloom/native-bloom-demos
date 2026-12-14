/**
 * Tree Multi Select · Selection propagation
 *
 * `selectionPropagation={{ toChildren, toParents }}` decides how far a tick spreads. Both on
 * (the default): ticking a neighborhood ticks its places, and the city shows a partial
 * tick. Children only: parents never change. Parents only: ticking a parent leaves its
 * children alone, but ticking every child ticks the parent. Off: every node is its own
 * checkbox.
 *
 * Switching remounts the tree (`key`) so each mode starts from the same selection. The
 * text color and themed caret only make the defaults readable in dark mode.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  TreeView,
  type ExpandIconProps,
  type SelectionPropagation,
} from 'react-native-tree-multi-select';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useColors } from '@/design-system';
import { PLACES } from '../data';

type Mode = 'both' | 'children' | 'parents' | 'off';

const MODES: Record<Mode, SelectionPropagation> = {
  both: { toChildren: true, toParents: true },
  children: { toChildren: true, toParents: false },
  parents: { toChildren: false, toParents: true },
  off: { toChildren: false, toParents: false },
};

const OPTIONS: { value: Mode; label: string; emoji: string }[] = [
  { value: 'both', label: 'Both ways', emoji: '↕️' },
  { value: 'children', label: 'Children', emoji: '⬇️' },
  { value: 'parents', label: 'Parents', emoji: '⬆️' },
  { value: 'off', label: 'Off', emoji: '⏹️' },
];

function Caret({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  return (
    <FontAwesome name={isExpanded ? 'caret-down' : 'caret-right'} size={20} color={colors.text} />
  );
}

export function SelectionPropagationDemo() {
  const colors = useColors();
  const [mode, setMode] = useState<Mode>('both');

  return (
    <DemoStage>
      <Showcase padding="md" below={<VariantBar value={mode} options={OPTIONS} onChange={setMode} />}>
        <View style={styles.tree}>
          <TreeView
            key={mode}
            data={PLACES}
            selectionPropagation={MODES[mode]}
            preExpandedIds={['nyc', 'brooklyn', 'queens']}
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
  tree: { height: 380 },
});
