/**
 * Pickers · Plan a meetup
 *
 * A small form built from picker fields: `SelectPicker` for the place, `DatePickerField`
 * for the day, `TimeRangePickerField` for the hours and a multiple `SelectPicker` (chips)
 * for who's coming. Each field opens its picker in a sheet and only reports on Done, so
 * the invite card on top changes once per choice. "Send invites" waits until every field
 * has a value.
 */
import {
  DatePickerField,
  SelectPicker,
  TimeRangePickerField,
  formatDate,
  formatTimeRange,
} from '@elik56a/react-native-pickers';
import type { TimeRange } from '@elik56a/react-native-pickers';
import { useState } from 'react';
import { StyleSheet, Text as RNText, View } from 'react-native';

import { people } from '@/demos/_shared/fixtures';
import { DemoStage } from '@/demos/_shared/stage';
import { Avatar, Button, Card, IconTile, Text } from '@/design-system';

const icon = (emoji: string) => <RNText style={{ fontSize: 22 }}>{emoji}</RNText>;

const PLACES = [
  { value: 'Plentea Matcha', description: '60 Furman St', emoji: '🍵' },
  { value: 'Kettl Greenpoint', description: '70 Greenpoint Ave', emoji: '🫖' },
  { value: 'Neighbors Café', description: 'Pier 1', emoji: '🥐' },
].map((place) => ({ ...place, label: place.value, icon: icon(place.emoji) }));

const FRIENDS = people.slice(1).map((person) => ({
  value: person.name,
  label: person.name,
  icon: <Avatar name={person.name} size={32} />,
}));

export function PlanMeetupDemo() {
  const [place, setPlace] = useState<string | null>(null);
  const [day, setDay] = useState<Date | null>(null);
  const [hours, setHours] = useState<TimeRange | undefined>();
  const [friends, setFriends] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const ready = place && day && hours && friends.length > 0;
  const emoji = PLACES.find((p) => p.value === place)?.emoji ?? '📍';

  return (
    <DemoStage
      align="top"
      scroll
      footer={
        <Button
          label={sent ? 'Invites sent ✓' : 'Send invites'}
          fullWidth
          disabled={!ready || sent}
          onPress={() => setSent(true)}
        />
      }>
      <Card style={styles.invite}>
        <IconTile emoji={emoji} color="#EEF6E2" />
        <View style={styles.inviteText}>
          <Text variant="bodyStrong">{place ?? 'Somewhere nice'}</Text>
          <Text variant="label" color="textSecondary">
            {day
              ? formatDate(day, undefined, { weekday: 'short', month: 'short', day: 'numeric' })
              : 'Any day'}
            {hours ? ` · ${formatTimeRange(hours)}` : ''}
          </Text>
          <Text variant="label" color="textSecondary">
            {friends.length ? `With ${friends.join(', ')}` : 'Just you so far'}
          </Text>
        </View>
      </Card>

      <Card style={styles.form}>
        <SelectPicker
          label="Where"
          placeholder="Choose a place"
          options={PLACES}
          value={place}
          onChange={(next) => {
            setPlace(next);
            setSent(false);
          }}
        />
        <DatePickerField
          label="Day"
          placeholder="Pick a day"
          value={day}
          onConfirm={(next) => {
            setDay(next);
            setSent(false);
          }}
          minDate={new Date()}
        />
        <TimeRangePickerField
          label="Time"
          placeholder="From – to"
          value={hours}
          onConfirm={(next) => {
            setHours(next);
            setSent(false);
          }}
          minuteInterval={15}
        />
        <SelectPicker
          multiple
          label="Who’s coming"
          placeholder="Invite friends"
          options={FRIENDS}
          value={friends}
          onChange={(next) => {
            setFriends(next);
            setSent(false);
          }}
        />
      </Card>
    </DemoStage>
  );
}

const styles = StyleSheet.create({
  invite: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  inviteText: { flex: 1, gap: 2 },
  form: { gap: 16 },
});
