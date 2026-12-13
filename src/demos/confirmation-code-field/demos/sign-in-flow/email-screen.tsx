import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, IconTile, Screen, Text, spacing, useColors } from '@/design-system';

export default function EmailScreen() {
  const router = useRouter();
  const colors = useColors();
  const [email, setEmail] = useState('sam@example.com');
  const valid = /^\S+@\S+\.\S+$/.test(email);

  function sendCode() {
    router.push({
      pathname: '/flows/confirmation-code-field/sign-in-flow/code',
      params: { email },
    });
  }

  return (
    <Screen header={{ title: 'Sign in with email code', back: false }} scroll={false} bleed>
      <DemoStage
        align="top"
        avoidKeyboard
        footer={<Button label="Send code" fullWidth disabled={!valid} onPress={sendCode} />}>
        <View style={styles.header}>
          <IconTile emoji="👋" color={colors.surfaceMuted} size={56} />
          <Text variant="title" align="center">
            Sign in to Bond
          </Text>
          <Text color="textSecondary" align="center">
            We’ll email you a code. No password needed
          </Text>
        </View>
        <Card padding={0}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoFocus
            placeholder="Email address"
            placeholderTextColor={colors.textTertiary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="send"
            onSubmitEditing={() => valid && sendCode()}
            style={[styles.input, { color: colors.text }]}
          />
        </Card>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.lg },
  input: { height: 54, paddingHorizontal: spacing.lg, fontSize: 17 },
});
