/**
 * Swirl · Touch pixel blob
 *
 * The `pixelBlob` preset pixelates a soft round patch of the swirl around `pointer`, a
 * Reanimated shared value holding a position in points inside the view. A Gesture
 * Handler pan writes the finger's position into it on the UI thread, so the blob follows
 * the finger without any React renders. The blob starts in the middle and stays where
 * the finger lifts; set the pointer to `{ x: -9999, y: -9999 }` to hide it.
 *
 * `blobSize` (share of the view) and `blobCell` (pixel size in points) tune the patch.
 *
 * Extra package: react-native-gesture-handler. The screen turns off the iOS 26
 * full-width back swipe (see the library's Provider) so horizontal drags reach the pan.
 */
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';
import { SwirlBackground } from 'react-native-swirl';

import { DemoStage } from '@/demos/_shared/stage';

export function PixelBlobDemo() {
  const pointer = useSharedValue({ x: -9999, y: -9999 });

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => pointer.set({ x: e.x, y: e.y }))
    .onUpdate((e) => pointer.set({ x: e.x, y: e.y }));

  // Start with the blob in the middle so it shows before the first touch.
  function centerBlob(e: LayoutChangeEvent) {
    const { width, height } = e.nativeEvent.layout;
    pointer.set({ x: width / 2, y: height / 2 });
  }

  return (
    <DemoStage>
      <GestureDetector gesture={pan}>
        <View style={styles.card} onLayout={centerBlob}>
          <SwirlBackground
            preset="pixelBlob"
            palette="ocean"
            params={{ blobSize: 0.16, blobCell: 16 }}
            pointer={pointer}
            style={styles.fill}
          />
        </View>
      </GestureDetector>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 460,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  fill: { flex: 1 },
});
