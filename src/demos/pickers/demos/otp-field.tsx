/**
 * Pickers · Code field
 *
 * `OtpField` is a one-time code input: one box per character, with paste and SMS autofill
 * handled. `onComplete` fires when the last box is filled; check the code there and pass
 * `error` to show the boxes as invalid with a message. Any code but 123456 is rejected
 * here: the boxes clear for another try, and typing clears the error. Don't disable the
 * field while checking; that blurs it and closes the keyboard.
 *
 * Keyboard: `DemoStage avoidKeyboard` (react-native-keyboard-controller) keeps the boxes
 * above it, and a tap outside closes it. iOS (1.0.0): the boxes can't be tapped back into
 * focus, because the real input is fully transparent and iOS skips transparent views
 * when it routes taps. The Pressable below re-mounts the field with `autoFocus` (its
 * `key` changes), which opens the keyboard again; the code is kept since it's controlled.
 */
import { OtpField } from '@elik56a/react-native-pickers';
import { useEffect, useState } from 'react';
import { Pressable } from 'react-native';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

type Status = 'typing' | 'checking' | 'wrong' | 'ok';

export function OtpFieldDemo() {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('typing');
  const [focusKey, setFocusKey] = useState(0);

  useEffect(() => {
    if (status !== 'checking') return;
    const timer = setTimeout(() => {
      const ok = code === '123456';
      setStatus(ok ? 'ok' : 'wrong');
      // Clear a wrong code so the next try starts at the first box.
      if (!ok) setCode('');
    }, 700);
    return () => clearTimeout(timer);
  }, [status, code]);

  return (
    <DemoStage avoidKeyboard align="top">
      <Showcase>
        <Text variant="heading" align="center">
          Enter the code we sent to Sam
        </Text>
        <Pressable
          accessible={false}
          disabled={status === 'ok'}
          onPress={() => setFocusKey((key) => key + 1)}>
          <OtpField
            key={focusKey}
            autoFocus
            value={code}
            onChange={(next) => {
              setCode(next);
              if (next) setStatus('typing');
            }}
            onComplete={() => setStatus('checking')}
            disabled={status === 'ok'}
            error={status === 'wrong' ? 'That code didn’t match. Try 123456' : undefined}
            helperText={
              status === 'checking' ? 'Checking…' : status === 'ok' ? 'You’re in ✓' : undefined
            }
          />
        </Pressable>
      </Showcase>
    </DemoStage>
  );
}
