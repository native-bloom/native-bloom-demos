/**
 * Fast Shimmer · Skeleton layouts
 *
 * Any layout becomes a skeleton by swapping its content for shaped bones: a `Shimmer`
 * whose `style` gives it a size, corner radius and grey background.
 * List rows, a photo grid, chat bubbles (aligned left and right like the real thread) and
 * a profile header, all under one `ShimmerProvider`. Matching the real layout keeps the
 * screen from jumping when the content arrives.
 */
import { useState } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Shimmer, ShimmerProvider } from 'react-native-fast-shimmer';

import { DemoStage, Showcase, VariantBar } from '@/demos/_shared/stage';
import { useTheme } from '@/design-system';

type Layout = 'list' | 'grid' | 'chat' | 'profile';

const OPTIONS: { value: Layout; label: string; emoji: string }[] = [
  { value: 'list', label: 'List', emoji: '📋' },
  { value: 'grid', label: 'Grid', emoji: '🖼️' },
  { value: 'chat', label: 'Chat', emoji: '💬' },
  { value: 'profile', label: 'Profile', emoji: '👤' },
];

/**
 * The Shimmer is the bone itself: its `style` gives the size, corners and grey (it already
 * clips with `overflow: 'hidden'`). Bones side by side then share one sweep, because each
 * band is offset by the shimmer's x inside its parent.
 */
function Bone({ style }: { style: ViewStyle | ViewStyle[] }) {
  const { colors, scheme } = useTheme();
  const band = scheme === 'dark' ? '#FFFFFF1F' : '#FFFFFFFF';
  return (
    <Shimmer
      style={[styles.bone, { backgroundColor: colors.surfacePressed }, style].flat()}
      linearGradients={['transparent', band, 'transparent']}
    />
  );
}

function ListSkeleton() {
  return (
    <View style={styles.stack}>
      {[0, 1, 2, 3].map((row) => (
        <View key={row} style={styles.row}>
          <Bone style={styles.tile} />
          <View style={styles.rowText}>
            <Bone style={styles.title} />
            <Bone style={styles.subtitle} />
          </View>
        </View>
      ))}
    </View>
  );
}

function GridSkeleton() {
  return (
    <View style={styles.grid}>
      {[0, 1, 2, 3, 4, 5].map((cell) => (
        <Bone key={cell} style={styles.photo} />
      ))}
    </View>
  );
}

function ChatSkeleton() {
  return (
    <View style={styles.stack}>
      <Bone style={[styles.bubble, styles.theirs, { width: '62%' }]} />
      <Bone style={[styles.bubble, styles.theirs, { width: '44%' }]} />
      <Bone style={[styles.bubble, styles.mine, { width: '55%' }]} />
      <Bone style={[styles.bubble, styles.theirs, { width: '70%', height: 58 }]} />
      <Bone style={[styles.bubble, styles.mine, { width: '38%' }]} />
    </View>
  );
}

function ProfileSkeleton() {
  return (
    <View style={styles.profile}>
      <Bone style={styles.profileAvatar} />
      <Bone style={styles.profileName} />
      <Bone style={styles.profileHandle} />
      <View style={styles.stats}>
        {[0, 1, 2].map((stat) => (
          <Bone key={stat} style={styles.stat} />
        ))}
      </View>
      <Bone style={styles.profileButton} />
    </View>
  );
}

const LAYOUTS = {
  list: ListSkeleton,
  grid: GridSkeleton,
  chat: ChatSkeleton,
  profile: ProfileSkeleton,
};

export function SkeletonLayoutsDemo() {
  const [layout, setLayout] = useState<Layout>('list');
  const Skeleton = LAYOUTS[layout];

  return (
    <DemoStage>
      <ShimmerProvider duration={1600}>
        <Showcase below={<VariantBar value={layout} options={OPTIONS} onChange={setLayout} />}>
          <View style={styles.frame}>
            <Skeleton />
          </View>
        </Showcase>
      </ShimmerProvider>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  bone: { overflow: 'hidden', borderRadius: 8 },
  frame: { height: 290, justifyContent: 'center' },
  stack: { gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1, gap: 8 },
  tile: { width: 48, height: 48, borderRadius: 14 },
  title: { width: '72%', height: 14 },
  subtitle: { width: '48%', height: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  photo: { width: '31.5%', aspectRatio: 1, borderRadius: 12 },
  bubble: { height: 38, borderRadius: 19 },
  theirs: { alignSelf: 'flex-start', borderBottomLeftRadius: 6 },
  mine: { alignSelf: 'flex-end', borderBottomRightRadius: 6 },
  profile: { alignItems: 'center', gap: 10 },
  profileAvatar: { width: 76, height: 76, borderRadius: 38 },
  profileName: { width: 150, height: 18, marginTop: 4 },
  profileHandle: { width: 96, height: 12 },
  stats: { flexDirection: 'row', gap: 12, marginTop: 8 },
  stat: { width: 72, height: 44, borderRadius: 12 },
  profileButton: { width: 160, height: 40, borderRadius: 20, marginTop: 8 },
});
