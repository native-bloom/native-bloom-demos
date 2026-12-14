/**
 * Tree Multi Select · Custom checkbox and arrow
 *
 * `CheckboxComponent` replaces the built-in checkbox and its label. It gets `value` (`true`,
 * `false` or `'indeterminate'`), `text`, and `onValueChange`, which you call with the next
 * value. `ExpandCollapseIconComponent` replaces the caret and gets `isExpanded`. Here: a
 * rounded box in the accent color with a check or a dash, and a chevron that turns when
 * its branch opens (Reanimated).
 *
 * Both are plain React Native components, so they follow the app theme. Calling
 * `onValueChange(true)` from a partial tick selects the whole branch, as the built-in one does.
 *
 * Extra packages: @shopify/flash-list, @expo/vector-icons, react-native-reanimated.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import {
  TreeView,
  type CheckBoxViewProps,
  type ExpandIconProps,
} from 'react-native-tree-multi-select';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { useColors } from '@/design-system';
import { PLACES } from '../data';

function RoundCheckbox({ value, text, onValueChange }: CheckBoxViewProps) {
  const colors = useColors();
  const on = value !== false;
  return (
    <Pressable
      onPress={() => onValueChange(value !== true)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value === 'indeterminate' ? 'mixed' : value }}
      style={styles.checkRow}>
      <View
        style={[
          styles.box,
          on
            ? { backgroundColor: colors.accent, borderColor: colors.accent }
            : { borderColor: colors.textTertiary },
        ]}>
        {value === true ? <FontAwesome name="check" size={12} color={colors.onAccent} /> : null}
        {value === 'indeterminate' ? <View style={[styles.dash, { backgroundColor: colors.onAccent }]} /> : null}
      </View>
      <Text numberOfLines={1} style={[styles.label, { color: colors.text }]}>
        {text}
      </Text>
    </Pressable>
  );
}

function Chevron({ isExpanded }: ExpandIconProps) {
  const colors = useColors();
  const turn = useSharedValue(isExpanded ? 1 : 0);
  useEffect(() => {
    turn.set(withTiming(isExpanded ? 1 : 0, { duration: 180 }));
  }, [isExpanded, turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get() * 90}deg` }] }));
  return (
    <Animated.View style={[styles.chevron, style]}>
      <FontAwesome name="chevron-right" size={12} color={colors.textSecondary} />
    </Animated.View>
  );
}

export function CustomCheckboxDemo() {
  return (
    <DemoStage>
      <Showcase padding="md">
        <View style={styles.tree}>
          <TreeView
            data={PLACES}
            preExpandedIds={['nyc', 'brooklyn']}
            CheckboxComponent={RoundCheckbox}
            ExpandCollapseIconComponent={Chevron}
            indentationMultiplier={22}
          />
        </View>
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  tree: { height: 420 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, marginRight: 4 },
  box: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dash: { width: 10, height: 2, borderRadius: 1 },
  label: { fontSize: 16, flexShrink: 1 },
  chevron: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
});
