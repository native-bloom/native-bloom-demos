import { StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { memories } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Card, IconTile, ListRow, Screen, Text, spacing } from '@/design-system';

export default function WelcomeScreen() {
  return (
    <Screen header={{ title: 'Welcome', back: false }} scroll={false} bleed>
      <DemoStage align="top">
        <Animated.View entering={FadeInDown.springify()} style={styles.header}>
          <Avatar name="Sam Lee" size={72} />
          <Text variant="title" align="center">
            Welcome back, Sam
          </Text>
          <Text color="textSecondary" align="center">
            You’re signed in. Here’s what’s new
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(120).springify()}>
          <Card padding={0}>
            {memories.slice(0, 3).map((memory, index) => (
              <ListRow
                key={memory.id}
                divider={index > 0}
                leading={<IconTile emoji={memory.emoji} color={memory.color} size={44} />}
                title={memory.title}
                subtitle={`${memory.category} · ${memory.ago}`}
              />
            ))}
          </Card>
        </Animated.View>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: spacing.sm, marginTop: spacing.lg },
});
