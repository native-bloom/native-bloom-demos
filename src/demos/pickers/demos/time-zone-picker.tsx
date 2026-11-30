/**
 * Pickers · Time zone picker
 *
 * `TimeZonePicker` is a `SelectPicker` of IANA time zones with their current offset
 * (daylight saving included) and searchable city names. The device's zone is pinned at
 * the top unless you pass your own `preferred`. On Hermes the zone list ships with the
 * library, since the engine can't list zones itself. The value is an IANA name such as
 * `'Asia/Tokyo'`. `getTimeZoneOffset(zone)` (minutes ahead of UTC) converts the call time.
 */
import { TimeZonePicker, getTimeZoneOffset } from '@elik56a/react-native-pickers';
import { useState } from 'react';

import { DemoStage, Showcase } from '@/demos/_shared/stage';
import { Text } from '@/design-system';

// pickers 1.0.0 on iOS: while you search, the keyboard lifts the whole sheet by its height.
// At the default 80% the search field goes off the top of the screen; at half it fits.
const SEARCH_SHEET = { sheetProps: { height: 0.5 } };

/** 6 pm in New York today, written in `timeZone`, with the weekday in case it's another day. */
function meetingTime(timeZone: string) {
  // `getTimeZoneOffset` gives minutes ahead of UTC, daylight saving included.
  const newYork = getTimeZoneOffset('America/New_York') ?? -300;
  const now = new Date();
  const utc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 18) - newYork * 60e3;
  return new Date(utc).toLocaleString('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function TimeZonePickerDemo() {
  const [timeZone, setTimeZone] = useState<string | null>('Europe/Lisbon');

  return (
    <DemoStage>
      <Showcase>
        <Text variant="heading" align="center">
          Call with Sam · 6:00 PM in New York
        </Text>
        <TimeZonePicker
          sheet={SEARCH_SHEET}
          label="Show it in"
          value={timeZone}
          onChange={setTimeZone}
          preferred={['America/New_York', 'Europe/London', 'Asia/Tokyo']}
        />
        <Text color="textSecondary" align="center">
          {timeZone ? `That’s ${meetingTime(timeZone)} for you` : 'Pick a time zone'}
        </Text>
      </Showcase>
    </DemoStage>
  );
}
