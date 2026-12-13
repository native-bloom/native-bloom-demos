/**
 * Confirmation Code Field · Code field variants
 *
 * `CodeField` draws nothing itself: every look is just a different `renderCell`. Boxes,
 * an underline (border on a wrapping View, since iOS can't draw a single-side border on
 * Text), circles that fill in as you type, and pills that tint the next cell. The code
 * survives switching looks, because the value lives in your state, not in the cells.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the field
 * above it, and a tap outside closes it.
 */
import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
  type RenderCellOptions,
} from 'react-native-confirmation-code-field';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useColors, type ThemeColors } from '@/design-system';

const CELL_COUNT = 6;

type Look = 'boxes' | 'underline' | 'circles' | 'pills';

const OPTIONS: { value: Look; label: string; emoji: string }[] = [
  { value: 'boxes', label: 'Boxes', emoji: '🔲' },
  { value: 'underline', label: 'Underline', emoji: '➖' },
  { value: 'circles', label: 'Circles', emoji: '⚪️' },
  { value: 'pills', label: 'Pills', emoji: '💊' },
];

type CellProps = RenderCellOptions & { colors: ThemeColors; onLayout: (event: LayoutChangeEvent) => void };

function Content({ symbol, isFocused, color }: { symbol: string; isFocused: boolean; color: string }) {
  return (
    <Text style={[styles.symbol, { color }]}>{symbol || (isFocused ? <Cursor /> : null)}</Text>
  );
}

function BoxCell({ symbol, isFocused, colors, onLayout }: CellProps) {
  return (
    <View
      onLayout={onLayout}
      style={[styles.box, { borderColor: isFocused ? colors.text : colors.border }]}>
      <Content symbol={symbol} isFocused={isFocused} color={colors.text} />
    </View>
  );
}

function UnderlineCell({ symbol, isFocused, colors, onLayout }: CellProps) {
  return (
    <View
      onLayout={onLayout}
      style={[
        styles.underline,
        { borderBottomColor: isFocused || symbol ? colors.text : colors.border },
      ]}>
      <Content symbol={symbol} isFocused={isFocused} color={colors.text} />
    </View>
  );
}

function CircleCell({ symbol, isFocused, colors, onLayout }: CellProps) {
  return (
    <View
      onLayout={onLayout}
      style={[
        styles.circle,
        {
          backgroundColor: symbol ? colors.inverse : colors.surfaceMuted,
          borderColor: isFocused ? colors.text : 'transparent',
        },
      ]}>
      <Content symbol={symbol} isFocused={isFocused} color={symbol ? colors.onInverse : colors.text} />
    </View>
  );
}

function PillCell({ symbol, isFocused, colors, onLayout }: CellProps) {
  return (
    <View
      onLayout={onLayout}
      style={[
        styles.pill,
        {
          backgroundColor: isFocused ? colors.accentSoft : colors.surfaceMuted,
          borderColor: isFocused ? colors.accent : 'transparent',
        },
      ]}>
      <Content symbol={symbol} isFocused={isFocused} color={isFocused ? colors.accent : colors.text} />
    </View>
  );
}

const CELLS = { boxes: BoxCell, underline: UnderlineCell, circles: CircleCell, pills: PillCell };

export function VariantsDemo() {
  const colors = useColors();
  const [look, setLook] = useState<Look>('boxes');
  const [value, setValue] = useState('');
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });
  const Cell = CELLS[look];

  return (
    <DemoStage avoidKeyboard>
      <Showcase below={<VariantBar value={look} options={OPTIONS} onChange={setLook} />}>
        <CodeField
          {...clearProps}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          autoFocus
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          rootStyle={styles.root}
          renderCell={(cell) => (
            <Cell
              key={cell.index}
              {...cell}
              colors={colors}
              onLayout={getCellOnLayoutHandler(cell.index)}
            />
          )}
        />
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', minHeight: 56 },
  symbol: { fontSize: 24, fontWeight: '600' },
  box: {
    width: 44,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  underline: {
    width: 40,
    height: 52,
    borderBottomWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    width: 44,
    height: 56,
    borderRadius: 22,
    borderWidth: 1.5,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
