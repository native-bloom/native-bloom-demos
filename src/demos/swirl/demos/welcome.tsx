/**
 * Swirl · Welcome screen
 *
 * An onboarding screen on a full-screen `SwirlBackground` (`StyleSheet.absoluteFill`),
 * with the title and buttons laid out on top as ordinary views. The `purple` palette
 * with a little extra `vignette` keeps the edges dark, so white text reads anywhere and
 * the status bar switches to light content.
 */
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SwirlBackground } from 'react-native-swirl';

import { DemoStage } from '@/demos/_shared/stage';

export function WelcomeDemo() {
  return (
    <View style={styles.fill}>
      <StatusBar style="light" />
      <SwirlBackground palette="purple" params={{ vignette: 0.6 }} style={StyleSheet.absoluteFill} />
      <DemoStage
        style={styles.stage}
        footer={
          <View style={styles.actions}>
            <Pressable style={styles.primary} accessibilityRole="button">
              <Text style={styles.primaryLabel}>Get started</Text>
            </Pressable>
            <Pressable style={styles.secondary} accessibilityRole="button">
              <Text style={styles.secondaryLabel}>I already have an account</Text>
            </Pressable>
          </View>
        }>
        <Text style={styles.kicker}>Welcome to your circle</Text>
        <Text style={styles.title}>Make plans with the people you love</Text>
        <Text style={styles.body}>
          Share memories, find new spots and meet up with friends nearby.
        </Text>
      </DemoStage>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#1A1026' },
  stage: { justifyContent: 'flex-end', gap: 12, paddingBottom: 24 },
  kicker: { color: 'rgba(255,255,255,0.75)', fontSize: 16, fontWeight: '600' },
  title: { color: '#FFFFFF', fontSize: 42, lineHeight: 46, fontWeight: '800', letterSpacing: -1 },
  body: { color: 'rgba(255,255,255,0.85)', fontSize: 17, lineHeight: 24 },
  actions: { alignSelf: 'stretch', gap: 8 },
  primary: {
    height: 56,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: { color: '#1A1026', fontSize: 17, fontWeight: '700' },
  secondary: { height: 48, alignItems: 'center', justifyContent: 'center' },
  secondaryLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
