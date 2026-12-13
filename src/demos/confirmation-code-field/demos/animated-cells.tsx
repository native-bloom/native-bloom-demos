/**
 * Confirmation Code Field · Animated cells
 *
 * Cells are your own components, so they can animate. Each cell here is a Reanimated view
 * that animates two values: `filled` (the cell turns dark and the digit pops in) and
 * `focused` (the next cell to fill springs bigger and gets an accent ring). `renderCell` only
 * passes `symbol` and `isFocused` down; the cell animates when they change.
 *
 * Extra package: react-native-reanimated. Keyboard: `DemoStage avoidKeyboard`
 * (react-native-keyboard-controller) keeps the field above it, and a tap outside closes it.
 */
import { useEffect, useState } from 'react';
import { StyleSheet, type LayoutChangeEvent } from 'react-native';
import { CodeField, Cursor, useClearByFocusCell } from 'react-native-confirmation-code-field';
import Animated, {
  ZoomIn,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text as Label, useColors } from '@/design-system';

const CELL_COUNT = 6;
// Reanimated 4 spring: no overshoot (dampingRatio 1), short enough to keep up with typing.
const SPRING = { dampingRatio: 1, duration: 300 };

type CellProps = {
  symbol: string;
  isFocused: boolean;
  onLayout: (event: LayoutChangeEvent) => void;
};

function AnimatedCell({ symbol, isFocused, onLayout }: CellProps) {
  const colors = useColors();
  const filled = useSharedValue(symbol ? 1 : 0);
  const focused = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    filled.set(withTiming(symbol ? 1 : 0, { duration: 220 }));
  }, [symbol, filled]);
  useEffect(() => {
    focused.set(withSpring(isFocused ? 1 : 0, SPRING));
  }, [isFocused, focused]);

  const empty = colors.surfaceMuted;
  const full = colors.inverse;
  const ring = colors.accent;

  const style = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(filled.get(), [0, 1], [empty, full]),
    borderColor: interpolateColor(focused.get(), [0, 1], ['rgba(0,0,0,0)', ring]),
    transform: [{ scale: 1 + focused.get() * 0.08 - filled.get() * 0.04 }],
  }));

  return (
    <Animated.View onLayout={onLayout} style={[styles.cell, style]}>
      {symbol ? (
        <Animated.Text
          key={symbol}
          entering={ZoomIn.springify(SPRING.duration).dampingRatio(SPRING.dampingRatio)}
          style={[styles.symbol, { color: colors.onInverse }]}>
          {symbol}
        </Animated.Text>
      ) : isFocused ? (
        <Animated.Text style={[styles.symbol, { color: colors.accent }]}>
          <Cursor />
        </Animated.Text>
      ) : null}
    </Animated.View>
  );
}

export function AnimatedCellsDemo() {
  const [value, setValue] = useState('');
  const [clearProps, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });

  return (
    <DemoStage avoidKeyboard>
      <Showcase>
        <Label variant="heading" align="center">
          Enter the 6-digit code
        </Label>
        <CodeField
          {...clearProps}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          autoFocus
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          rootStyle={styles.root}
          renderCell={({ index, symbol, isFocused }) => (
            <AnimatedCell
              key={index}
              symbol={symbol}
              isFocused={isFocused}
              onLayout={getCellOnLayoutHandler(index)}
            />
          )}
        />
      </Showcase>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  root: { marginTop: 24, marginBottom: 4 },
  cell: {
    width: 44,
    height: 56,
    borderRadius: 14,
    borderCurve: 'continuous',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: { fontSize: 26, fontWeight: '700' },
});
