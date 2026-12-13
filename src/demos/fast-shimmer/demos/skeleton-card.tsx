/**
 * Fast Shimmer · Skeleton card
 *
 * A skeleton is shimmers shaped like the content: a circle for the avatar, rounded bars
 * for text, a block for the picture. Give the `Shimmer` its size, corners and grey through
 * `style` (it clips its band itself). Make the shimmer the shape rather than a child that
 * fills one: each band is offset by the shimmer's x inside its parent, so shapes side by
 * side share one sweep instead of flashing together. Every shimmer needs a
 * `ShimmerProvider` above it: the provider runs one shared animation for all of them
 * (`duration` 3000 ms by default) and stops it when no shimmer is mounted.
 *
 * The band is the library's default white sweep. On dark backgrounds full white glares,
 * so the dark theme passes the same band at 12% (`#FFFFFF1F`; band colors must be hex,
 * `rgba()` logs a warning).
 */
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { useTheme } from '@/design-system';

function Bone({ style }: { style: ViewStyle }) {
  const { colors, scheme } = useTheme();
  const band = scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF';
  return (
    <Shimmer
      style={[styles.bone, { backgroundColor: colors.surfacePressed }, style]}
      linearGradients={['transparent', band, 'transparent']}
    />
  );
}

export function SkeletonCardDemo() {
  return (
    <DemoStage>
      <ShimmerProvider duration={1600}>
        <Showcase>
          <View style={styles.header}>
            <Bone style={styles.avatar} />
            <View style={styles.headerText}>
              <Bone style={styles.name} />
              <Bone style={styles.meta} />
            </View>
          </View>
          <Bone style={styles.picture} />
          <Bone style={styles.line} />
          <Bone style={styles.lineShort} />
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerText: { flex: 1, gap: 8 },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  name: { width: '55%', height: 14 },
  meta: { width: '35%', height: 12 },
  picture: { height: 180, borderRadius: 16, marginTop: 16 },
  line: { height: 14, marginTop: 16 },
  lineShort: { width: '70%', height: 14, marginTop: 10 },
});
