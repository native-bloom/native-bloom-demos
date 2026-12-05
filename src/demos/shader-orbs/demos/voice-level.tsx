/**
 * Shader Orbs · Voice level
 *
 * `volumes.input` and `volumes.output` (0 to 1) drive the orb from a microphone or a voice:
 * the louder, the more it churns. Levels change many times a second, so they go through
 * `live`: a function the orb reads every frame, returning a long-lived object you mutate,
 * which never re-renders React. Here holding the button feeds a made-up talking level; in
 * an app, write your recorder's metering value instead (expo-audio, react-native-audio-api).
 * Volumes ease toward the value you pass, so raw levels don't look jittery.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb01, type OrbValues } from 'react-native-shader-orbs';

import { DemoStage } from '@/demos/_shared/stage';

/** A talking-like level: syllables on top of a slower phrase rhythm. */
function talkingLevel(t: number) {
  const syllables = Math.abs(Math.sin(t * 9)) * 0.55;
  const phrases = (Math.sin(t * 1.7) + 1) * 0.2;
  return Math.min(1, 0.15 + syllables + phrases);
}

export function VoiceLevelDemo() {
  // One object for the orb's whole life; the orb reads it every frame.
  const values = useRef<OrbValues>({ state: 'idle', volumes: { input: 0 } });
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    if (!talking) return;
    const live = values.current;
    let frame = 0;
    const start = Date.now();
    const tick = () => {
      live.volumes = { input: talkingLevel((Date.now() - start) / 1000) };
      frame = requestAnimationFrame(tick);
    };
    live.state = 'speaking';
    tick();
    return () => {
      cancelAnimationFrame(frame);
      live.state = 'idle';
      live.volumes = { input: 0 };
    };
  }, [talking]);

  return (
    <DemoStage>
      <View style={styles.card}>
        <ShaderOrb orb={orb01} size={280} live={() => values.current} />
        <Text style={styles.caption}>{talking ? 'Listening…' : 'Hold the button and talk'}</Text>
      </View>
      <View style={styles.center}>
        <Pressable
          onPressIn={() => setTalking(true)}
          onPressOut={() => setTalking(false)}
          style={({ pressed }) => [styles.mic, pressed && styles.micPressed]}>
          <Text style={styles.micEmoji}>🎙️</Text>
          <Text style={styles.micLabel}>{talking ? 'Release to stop' : 'Hold to talk'}</Text>
        </Pressable>
      </View>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 28,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#07070B',
  },
  caption: { color: 'rgba(255,255,255,0.75)', fontSize: 16, fontWeight: '500' },
  center: { alignItems: 'center' },
  mic: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: '#111113',
  },
  micPressed: { transform: [{ scale: 0.96 }], backgroundColor: '#3478F6' },
  micEmoji: { fontSize: 18 },
  micLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
