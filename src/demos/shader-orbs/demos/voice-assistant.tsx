/**
 * Shader Orbs · Voice assistant
 *
 * A full-screen assistant built on one orb and its three moods. Tap the mic: the orb
 * listens (`speaking`, driven by `volumes.input`) while your question appears, thinks
 * (`thinking`) while the answer is "found", then answers (`volumes.output` follows the
 * reply as it types out) and settles back to `idle`. State and levels go through `live`,
 * so the per-frame levels never re-render React; only the text does. Everything here is
 * simulated and stops on its own; in an app, feed real recorder and speech levels.
 *
 * Orb shaders by XorDev (https://x.com/XorDev), via shadercn and react-native-shader-orbs.
 * The shaders are licensed for non-commercial use with attribution.
 *
 * Needs react-native-webgpu (config plugin `react-native-webgpu` and a dev build).
 */
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ShaderOrb, orb32, type OrbValues } from 'react-native-shader-orbs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Phase = 'idle' | 'listening' | 'thinking' | 'answering';

const QUESTION = 'Find a matcha place for Friday with Sam';
const ANSWER = 'Plentea Matcha has a table for two at 7 pm. Want me to book it?';

const PHASE_LABEL: Record<Phase, string> = {
  idle: 'Tap to talk',
  listening: 'Listening…',
  thinking: 'Thinking…',
  answering: 'Speaking',
};

export function VoiceAssistantDemo() {
  const insets = useSafeAreaInsets();
  const values = useRef<OrbValues>({ state: 'idle', volumes: { input: 0, output: 0 } });
  const [phase, setPhase] = useState<Phase>('idle');
  const [heard, setHeard] = useState('');
  const [reply, setReply] = useState('');

  useEffect(() => {
    if (phase === 'idle') {
      values.current.state = 'idle';
      values.current.volumes = { input: 0, output: 0 };
      return;
    }
    const start = Date.now();
    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seconds = () => (Date.now() - start) / 1000;

    if (phase === 'listening') {
      values.current.state = 'speaking';
      const tick = () => {
        const t = seconds();
        values.current.volumes = { input: 0.25 + Math.abs(Math.sin(t * 8)) * 0.6, output: 0 };
        setHeard(QUESTION.slice(0, Math.round(t * 22)));
        frame = requestAnimationFrame(tick);
      };
      tick();
      timers.push(setTimeout(() => setPhase('thinking'), 2200));
    } else if (phase === 'thinking') {
      values.current.state = 'thinking';
      values.current.volumes = { input: 0, output: 0 };
      timers.push(setTimeout(() => setPhase('answering'), 1600));
    } else {
      values.current.state = 'speaking';
      const tick = () => {
        const t = seconds();
        values.current.volumes = { input: 0, output: 0.3 + Math.abs(Math.sin(t * 6.5)) * 0.55 };
        setReply(ANSWER.slice(0, Math.round(t * 20)));
        frame = requestAnimationFrame(tick);
      };
      tick();
      timers.push(setTimeout(() => setPhase('idle'), 3600));
    }

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [phase, values]);

  return (
    <View
      style={[styles.screen, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
      <StatusBar style="light" />
      <Text style={styles.heard} numberOfLines={2}>
        {heard ? `“${heard}”` : 'Ask me anything about your plans'}
      </Text>

      <View style={styles.orb}>
        <ShaderOrb orb={orb32} size={320} live={() => values.current} />
      </View>

      <Text style={styles.reply} numberOfLines={3}>
        {reply}
      </Text>

      <Pressable
        disabled={phase !== 'idle'}
        onPress={() => {
          setHeard('');
          setReply('');
          setPhase('listening');
        }}
        style={({ pressed }) => [
          styles.mic,
          phase !== 'idle' && styles.micBusy,
          pressed && styles.micPressed,
        ]}>
        <Text style={styles.micEmoji}>🎙️</Text>
      </Pressable>
      <Text style={styles.phase}>{PHASE_LABEL[phase]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#07070B', paddingHorizontal: 24 },
  heard: {
    minHeight: 56,
    color: 'rgba(255,255,255,0.6)',
    fontSize: 18,
    textAlign: 'center',
  },
  orb: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  reply: {
    minHeight: 84,
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  mic: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginTop: 12,
  },
  micBusy: { backgroundColor: 'rgba(255,255,255,0.25)' },
  micPressed: { transform: [{ scale: 0.94 }] },
  micEmoji: { fontSize: 28 },
  phase: { marginTop: 10, color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: '600' },
});
