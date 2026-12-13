import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import {
  CreditCardView,
  LiteCreditCardInput,
  type CreditCardFormData,
  type CreditCardFormField,
} from 'react-native-credit-card-input';

import { DemoStage } from '@/demos/_shared/stage';
import { Button, Card, Screen, spacing, useColors } from '@/design-system';
import { useWallet } from './wallet';

type Field = CreditCardFormField | 'name';

export default function AddCardScreen() {
  const router = useRouter();
  const colors = useColors();
  const { add } = useWallet();
  const [name, setName] = useState('');
  const [form, setForm] = useState<CreditCardFormData>();
  const [focusedField, setFocusedField] = useState<Field>('name');

  const values = form?.values;
  const canAdd = !!form?.valid && name.trim().length > 1;

  function addToWallet() {
    if (!values) return;
    add({
      type: values.type,
      last4: values.number.replace(/\s/g, '').slice(-4),
      expiry: values.expiry,
      name: name.trim(),
    });
    router.back();
  }

  return (
    <Screen header={{ title: 'Add card' }} scroll={false} bleed>
      <DemoStage
        align="top"
        avoidKeyboard
        footer={
          <Button label="Add to wallet" fullWidth disabled={!canAdd} onPress={addToWallet} />
        }>
        <CreditCardView
          focusedField={focusedField}
          type={values?.type}
          number={values?.number}
          expiry={values?.expiry}
          cvc={values?.cvc}
          name={name}
          placeholders={{
            number: '•••• •••• •••• ••••',
            expiry: '••/••',
            cvc: '•••',
            name: 'YOUR NAME',
          }}
          style={styles.card}
        />
        <Card padding={0}>
          <TextInput
            autoFocus
            value={name}
            onChangeText={setName}
            onFocus={() => setFocusedField('name')}
            placeholder="Name on card"
            placeholderTextColor={colors.textTertiary}
            autoComplete="cc-name"
            autoCapitalize="words"
            returnKeyType="next"
            style={[styles.name, { color: colors.text }]}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <LiteCreditCardInput
            onChange={setForm}
            onFocusField={setFocusedField}
            inputStyle={{ color: colors.text }}
          />
        </Card>
      </DemoStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center', marginTop: spacing.sm },
  name: { height: 52, paddingHorizontal: 15, fontSize: 16 },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 15 },
});
