import type { LibraryDefinition } from '../types';
import { ActionSheetDemo } from './demos/action-sheet';
import { AgendaDemo } from './demos/agenda';
import { AmountFieldDemo } from './demos/amount-field';
import { ColorPickerDemo } from './demos/color-picker';
import { CountryPickerDemo } from './demos/country-picker';
import { DatePickerDemo } from './demos/date-picker';
import { DateRangeDemo } from './demos/date-range';
import { DateTimeDemo } from './demos/date-time';
import { DateWheelDemo } from './demos/date-wheel';
import { DesignsDemo } from './demos/designs';
import { DurationPickerDemo } from './demos/duration-picker';
import { EmojiPickerDemo } from './demos/emoji-picker';
import { ExpandableCalendarDemo } from './demos/expandable-calendar';
import { HorizontalListDemo } from './demos/horizontal-list';
import { LanguagePickerDemo } from './demos/language-picker';
import { MarkedDatesDemo } from './demos/marked-dates';
import { MenuDemo } from './demos/menu';
import { MonthPickerDemo } from './demos/month-picker';
import { MoodCalendarDemo } from './demos/mood-calendar';
import { MultiWheelDemo } from './demos/multi-wheel';
import { OtpFieldDemo } from './demos/otp-field';
import { PhoneFieldDemo } from './demos/phone-field';
import { PickerFieldsDemo } from './demos/picker-fields';
import { PlanMeetupDemo } from './demos/plan-meetup';
import { RatingDemo } from './demos/rating';
import { ScheduleDemo } from './demos/schedule';
import { SelectListDemo } from './demos/select-list';
import { SelectPickerDemo } from './demos/select-picker';
import { SliderDemo } from './demos/slider';
import { SplitBillDemo } from './demos/split-bill';
import { ThemingDemo } from './demos/theming';
import { TimePickerDemo } from './demos/time-picker';
import { TimeRangeDemo } from './demos/time-range';
import { TimeZonePickerDemo } from './demos/time-zone-picker';
import { TimelineDemo } from './demos/timeline';
import { WeekStripDemo } from './demos/week-strip';
import { WheelPickerDemo } from './demos/wheel-picker';
import { PickersDemoProvider } from './provider';

export const pickers: LibraryDefinition = {
  slug: 'pickers',
  name: 'React Native Pickers',
  packageName: '@elik56a/react-native-pickers',
  tagline: 'Every picker an app needs, in plain JavaScript with native designs.',
  description:
    'Wheels, time, duration, date and range calendars, month and week strips, an expandable calendar, agenda and timeline, selects with search, country, language, time zone, phone, currency and amount fields, emoji and color pickers, a slider, star rating and code field, plus bottom sheets, action sheets and menus. No native code: it runs in Expo Go, and each picker follows the iOS, Material or web design of the platform it runs on.',
  emoji: '🎡',
  color: '#FFF1DB',
  category: 'Inputs',
  links: [
    { label: 'Docs', url: 'https://react-native-pickers.dev/', icon: 'docs' },
    { label: 'GitHub', url: 'https://github.com/elik56a/react-native-pickers', icon: 'github' },
  ],
  install: ['@elik56a/react-native-pickers'],
  setup:
    'Nothing to set up: no native code, no peer packages, and `PickersProvider` is optional (for app-wide theme tokens or one design everywhere). Pickers follow `useColorScheme()` for light and dark. Screens with swipeable calendars, timelines or sliders set `fullScreenGestureEnabled: false` so the iOS 26 back swipe does not steal the drag.',
  Provider: PickersDemoProvider,
  demos: [
    {
      slug: 'wheel-picker',
      title: 'Wheel picker',
      emoji: '🎡',
      level: 'basic',
      kind: 'showcase',
      description: 'A scrolling wheel in plain JavaScript: 3D, sharper or flat.',
      component: WheelPickerDemo,
    },
    {
      slug: 'time-picker',
      title: 'Time picker',
      emoji: '⏰',
      level: 'basic',
      kind: 'showcase',
      description: 'Pick a time on wheels, a clock dial, typed fields or columns.',
      component: TimePickerDemo,
    },
    {
      slug: 'date-picker',
      title: 'Date picker',
      emoji: '📅',
      level: 'basic',
      kind: 'showcase',
      description: 'A month calendar with swipe paging and past days disabled.',
      component: DatePickerDemo,
    },
    {
      slug: 'select-picker',
      title: 'Select picker',
      emoji: '🔽',
      level: 'basic',
      kind: 'showcase',
      description: 'A form field that opens its options in a searchable bottom sheet.',
      component: SelectPickerDemo,
    },
    {
      slug: 'emoji-picker',
      title: 'Emoji picker',
      emoji: '😀',
      level: 'basic',
      kind: 'showcase',
      description: 'An emoji keyboard with categories, search and skin tones.',
      component: EmojiPickerDemo,
    },
    {
      slug: 'slider',
      title: 'Slider',
      emoji: '🎚️',
      level: 'basic',
      kind: 'showcase',
      description: 'One thumb, a range, or labelled marks to snap to.',
      component: SliderDemo,
    },
    {
      slug: 'rating',
      title: 'Star rating',
      emoji: '⭐️',
      level: 'basic',
      kind: 'showcase',
      description: 'Tap or drag across stars, in whole or half steps, or show a score.',
      component: RatingDemo,
    },
    {
      slug: 'otp-field',
      title: 'Code field',
      emoji: '🔢',
      level: 'basic',
      kind: 'showcase',
      description: 'A one-time code input that checks the code when the last box fills.',
      component: OtpFieldDemo,
    },
    {
      slug: 'multi-wheel',
      title: 'Multi-column wheel',
      emoji: '🧋',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Several wheels side by side under one selection band.',
      component: MultiWheelDemo,
    },
    {
      slug: 'date-wheel',
      title: 'Birthday wheels',
      emoji: '🎂',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Day, month and year wheels in the locale’s order.',
      component: DateWheelDemo,
    },
    {
      slug: 'date-range',
      title: 'Date range',
      emoji: '🏝️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Pick a range, several days, or a whole range from a preset chip.',
      component: DateRangeDemo,
    },
    {
      slug: 'marked-dates',
      title: 'Marked dates',
      emoji: '🔵',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Dots, prices and sold-out days on the calendar.',
      component: MarkedDatesDemo,
    },
    {
      slug: 'date-time',
      title: 'Date and time',
      emoji: '🗓️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A day and a time in one picker, on wheels or a calendar.',
      component: DateTimeDemo,
    },
    {
      slug: 'time-range',
      title: 'Time range',
      emoji: '↔️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A start and an end time that move together.',
      component: TimeRangeDemo,
    },
    {
      slug: 'duration-picker',
      title: 'Duration picker',
      emoji: '⏳',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Pick a length of time on wheels, boxes or columns.',
      component: DurationPickerDemo,
    },
    {
      slug: 'month-picker',
      title: 'Month picker',
      emoji: '🈷️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A month and year on wheels or a grid.',
      component: MonthPickerDemo,
    },
    {
      slug: 'week-strip',
      title: 'Week strip',
      emoji: '📆',
      level: 'intermediate',
      kind: 'showcase',
      description: 'One week of days in a row, with dots on the days that have plans.',
      component: WeekStripDemo,
    },
    {
      slug: 'expandable-calendar',
      title: 'Expandable calendar',
      emoji: '↕️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A week strip you drag open into the whole month.',
      component: ExpandableCalendarDemo,
    },
    {
      slug: 'agenda',
      title: 'Agenda',
      emoji: '📋',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Plans listed day by day under sticky dates.',
      component: AgendaDemo,
    },
    {
      slug: 'timeline',
      title: 'Timeline',
      emoji: '🕘',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A calendar day view: events on an hour grid, one day or three.',
      component: TimelineDemo,
    },
    {
      slug: 'select-list',
      title: 'Select list',
      emoji: '✅',
      level: 'intermediate',
      kind: 'showcase',
      description: 'An inline list with search and checkboxes, capped at four picks.',
      component: SelectListDemo,
    },
    {
      slug: 'horizontal-list',
      title: 'Segments and chips',
      emoji: '💊',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A segmented control and a scrolling row of filter chips.',
      extraPackages: ['react-native-reanimated'],
      component: HorizontalListDemo,
    },
    {
      slug: 'country-picker',
      title: 'Country picker',
      emoji: '🌍',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Every country with flags and dialing codes, favourites first.',
      component: CountryPickerDemo,
    },
    {
      slug: 'language-picker',
      title: 'Language picker',
      emoji: '🗣️',
      level: 'intermediate',
      kind: 'showcase',
      description: 'The languages your app speaks, each with a flag.',
      component: LanguagePickerDemo,
    },
    {
      slug: 'time-zone-picker',
      title: 'Time zone picker',
      emoji: '🌐',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Time zones with their offsets, to show a call in your own time.',
      component: TimeZonePickerDemo,
    },
    {
      slug: 'amount-field',
      title: 'Amount field',
      emoji: '💵',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A large money input that formats as you type, with a currency button.',
      component: AmountFieldDemo,
    },
    {
      slug: 'phone-field',
      title: 'Phone field',
      emoji: '📞',
      level: 'intermediate',
      kind: 'showcase',
      description: 'A phone number input that formats for the chosen country.',
      component: PhoneFieldDemo,
    },
    {
      slug: 'color-picker',
      title: 'Color picker',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Pick a color from tabs, swatches or a spectrum.',
      component: ColorPickerDemo,
    },
    {
      slug: 'menu',
      title: 'Menu',
      emoji: '📌',
      level: 'intermediate',
      kind: 'scenario',
      description: 'A pull-down menu on a ⋯ button, and a context menu on a long press.',
      component: MenuDemo,
    },
    {
      slug: 'action-sheet',
      title: 'Action sheet',
      emoji: '🗂️',
      level: 'intermediate',
      kind: 'isolated',
      description: 'Action sheets with icons, a ✓ choice and a destructive confirm.',
      component: ActionSheetDemo,
    },
    {
      slug: 'picker-fields',
      title: 'Picker fields',
      emoji: '🧾',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Form fields that open each picker in a sheet and report on Done.',
      component: PickerFieldsDemo,
    },
    {
      slug: 'designs',
      title: 'iOS, Material and web',
      emoji: '📱',
      level: 'advanced',
      kind: 'showcase',
      description: 'One picker in the iOS, Material and web designs.',
      component: DesignsDemo,
    },
    {
      slug: 'theming',
      title: 'Theming',
      emoji: '🖌️',
      level: 'advanced',
      kind: 'showcase',
      description: 'Brand colors, radius and a dark look through PickersProvider.',
      component: ThemingDemo,
    },
    {
      slug: 'mood-calendar',
      title: 'Mood calendar',
      emoji: '😌',
      level: 'advanced',
      kind: 'showcase',
      description: 'Custom day cells: a calendar of logged moods.',
      component: MoodCalendarDemo,
    },
    {
      slug: 'plan-meetup',
      title: 'Plan a meetup',
      emoji: '🍵',
      level: 'advanced',
      kind: 'scenario',
      description: 'A meetup form of picker fields that fills an invite card.',
      component: PlanMeetupDemo,
    },
    {
      slug: 'schedule',
      title: 'Weekly schedule',
      emoji: '🗓️',
      level: 'advanced',
      kind: 'scenario',
      description: 'A week strip and a timeline kept on the same day; tap a slot to add a plan.',
      component: ScheduleDemo,
    },
    {
      slug: 'split-bill',
      title: 'Split the bill',
      emoji: '🍜',
      level: 'advanced',
      kind: 'scenario',
      description: 'An amount, a tip and friends worked out into each person’s share.',
      component: SplitBillDemo,
    },
  ],
};
