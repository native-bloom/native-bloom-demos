# Adding demos

How demos are structured. How they look lives in [DESIGN.md](../DESIGN.md). The end-to-end
workflow for a new library is the `add-library-demos` skill in `.claude/skills/`.

Every demo serves two readers:

| Reader | Needs | So the demo must be |
| ------ | ----- | ------------------- |
| A person watching the recording on Native Bloom | To get the idea in seconds and want it | One idea, little noise, attractive, realistic copy |
| An agent installing the block | To find the library calls and copy them | Self-contained code, library parts in plain React Native |

## What makes a good demo

1. **One idea.** "Toast variants", "Undo delete", "Glass toasts". If the title needs "and", split it.
2. **The right stage.** `isolated`, `showcase`, `scenario` or `flow` (DESIGN.md › Stages).
3. **Show the power, skip the plumbing.** Demo what looks impressive and what people build with the
   library. Leave out options that do not read on video (accessibility flags, font scaling, dev
   warnings). They stay in the library's own docs.
4. **No explanation on screen.** No code, notes, tag lists or logs. The title says what it is.

## Coverage per library

Aim for 8–14 demos that together cover what the library is good at. If the user names demos
(for example from screenshots of the website), those come first.

| Level | Covers |
| ----- | ------ |
| `basic` | Minimal setup, built-in variants, main content options |
| `intermediate` | Async flows, behaviour and layout options, attention effects |
| `advanced` | Custom styling, custom rendering, animation, and 2–4 real-world scenarios |

## Folder layout

```
src/demos/<library>/
  index.ts                  # LibraryDefinition: metadata + demo list
  data.ts                   # optional: sample data the library consumes (chart points, events)
  demos/
    <slug>.tsx              # component demo (isolated, showcase, scenario)
    <slug>/                 # flow demo
      layout.tsx            #   navigator + anything the library needs around it
      <name>-screen.tsx     #   one file per screen
src/app/flows/<library>/<slug>/
  _layout.tsx               # export { default } from '@/demos/<library>/demos/<slug>/layout'
  index.tsx                 # export { default } from '…/<first>-screen'
  <route>.tsx               # export { default } from '…/<other>-screen'
```

Route files only re-export; the code agents read lives under `src/demos/`.

## The registry entry

```ts
// Component demo
{
  slug: 'variants',            // = file name
  title: 'Toast variants',     // header, website and block name
  emoji: '🎨',
  level: 'basic',
  kind: 'isolated',            // 'isolated' | 'showcase' | 'scenario'
  chrome: 'header',            // optional; 'none' = full screen
  description: 'One sentence: the single idea.',
  extraPackages: ['expo-blur'],// optional; beyond the library's `install`
  platforms: ['ios'],          // optional; other platforms see a notice instead
  component: VariantsDemo,
}

// Flow demo
{
  slug: 'navigation',          // = folder name
  title: 'Toast after navigation',
  emoji: '🧭',
  level: 'advanced',
  kind: 'flow',
  description: 'One sentence: the single idea.',
  href: '/flows/sonner-native/navigation',
}
```

Every demo, flows included, opens at `nativebloomdemos://demo/<library>/<slug>`. Flow entries
redirect to their `href`.

## The library entry

```ts
export const myLib: LibraryDefinition = {
  slug: 'my-lib',                 // = folder name
  name: 'My Lib',
  packageName: 'my-lib',
  tagline: 'One line for cards.',
  description: 'A paragraph for the library screen.',
  emoji: '🧩',
  color: '#E8F0FF',               // icon tile background
  category: 'Inputs',             // home filter chip
  links: [
    { label: 'GitHub', url: 'https://github.com/…', icon: 'github' },
    { label: 'Docs', url: 'https://…', icon: 'docs' },
  ],
  install: ['my-lib', 'react-native-reanimated'], // everything `npx expo install` needs
  setup: 'Wrap the app in <MyProvider />.',       // app-level setup besides installing
  Provider: MyProvider,           // optional: wraps every demo of this library
  RootProvider: MyRootProvider,   // optional, rare: wraps the whole app
  onDemoExit: () => resetMyLib(), // optional: clear global state between demos
  demos: [ … ],
};
```

Register it in `src/demos/registry.ts`. Home, library and demo screens are generated.

### Where providers go

1. **Inside the demo file** when the demo can own it (sonner mounts `<Toaster />` per demo).
   Best for agents: the whole setup is in one file.
2. **`Provider`** when every demo needs the same wrapper and repeating it would add noise
   (a portal host, a keyboard provider, a query client).
3. **`RootProvider`** only when the library breaks unless it sits above the navigator.

## File rules (what agents rely on)

- **Header comment.** Each demo file, and each flow's `layout.tsx`, starts with a JSDoc block:
  `Library · Demo title`, one paragraph on the idea, extra packages and platform caveats.
- **Library code in plain React Native.** Anything the library renders (custom content, icons,
  style objects, animation configs) uses `react-native` primitives and literal values.
- **Scene code may use the design system.** Triggers, cards, lists and layout come from
  `@/design-system`, `@/demos/_shared/stage` and `@/demos/_shared/fixtures`. They are chrome.
- **Module-level helpers** for long calls (`function showDarkCard() { toast(…) }`).
- **Clean up.** Clear timers in effect cleanups. Global library state is cleared by `onDemoExit`.
- **Library-shaped sample data** (chart points, calendar events) goes in `src/demos/<library>/data.ts`
  with a header saying where real data would come from. Make it deterministic (seeded), so every
  recording shows the same thing. People, memories and places still come from the shared fixtures.

## Scripts

```bash
npm run new:demo -- <library> <slug> "Title" --kind isolated|showcase|scenario|flow
npm run check:demos      # files exist, headers present, everything registered
npm run typecheck
npm run lint
npm run argent -- open <library> <slug>   # simulator helpers, see below
```

After adding flow routes, run `npx expo start` once so typed routes include them, or the
typecheck rejects the new `href`.

New native dependencies need a new dev build: `npx expo install <pkg>`, then `npm run ios`.

## Verify on the simulator

Look at every demo you add or change, the way a viewer will see it. Prefer the Argent MCP tools
when they are loaded; otherwise use the wrapper:

```bash
npm run argent -- open sonner-native variants   # deep link
npm run argent -- buttons                       # what can be tapped
npm run argent -- tap "Success" --exact
npm run argent -- shot variants-success         # → .argent/shots/variants-success.png
npm run argent -- swipe-back
```

Checklist per demo:

1. Every trigger produces the expected result, and the result is fully visible.
2. Nothing overlaps awkwardly: library output vs. header, list, keyboard or home indicator.
3. Light and dark mode (Settings chip on the home screen).
4. No "Open debugger to view warnings" banner. Read the console with Argent's
   `debugger-log-registry` when one appears.
5. Leaving the demo leaves no state behind (open the next demo and check).

## Gotchas learned so far

- **Expo UI `BottomSheet` + React Native content:** wrap the content in `RNHostView` from
  `@expo/ui`, or it renders but never receives touches. Give the inner view an explicit width.
- **Keyboard: always react-native-keyboard-controller.** `KeyboardProvider` is mounted in the root
  layout. Use `<DemoStage avoidKeyboard>` (add `scroll` for long forms); it is built on the
  library's `KeyboardAvoidingView`, `KeyboardAwareScrollView` and `KeyboardStickyView`. In custom
  layouts import those components (or `useReanimatedKeyboardAnimation`) from
  `react-native-keyboard-controller`. Never use React Native's `KeyboardAvoidingView` or
  Reanimated's `useAnimatedKeyboard`: both under-measure the iOS 26 keyboard.
  Every demo that can show a keyboard needs it, not only text fields: wheels with
  tap-to-type, typed time / number boxes, search fields inside a component. A non-scrolling
  `avoidKeyboard` stage closes the keyboard on a tap on empty stage space and lets its body
  shrink: give a list or card that should yield height `flexShrink: 1`, and wrap a horizontal
  ScrollView (chips) in a plain `View` so it keeps its height. A `footer` rides on the
  keyboard, so don't put controls there that cover the focused field (move them into the
  content). Verify with the software keyboard on screen: once Argent's `keyboard` or `paste`
  tool has typed, iOS treats a hardware keyboard as attached and stops showing it; reset with
  `run_on_device simctl spawn defaults write com.apple.keyboard.preferences
  HardwareKeyboardLastSeen -bool NO`, then tap the field again.
- **Platform-specific demos:** set `platforms: ['ios']` when a demo only makes sense on one
  platform. Say why in the header comment.
- **React Compiler is on:** mutate Reanimated shared values with `.set()` / `.get()`, never `.value =`.
- **Reanimated 4 springs are not Reanimated 3 springs.** The defaults are now
  `mass: 4, stiffness: 900, damping: 120` (a damping ratio of 1, no bounce), not v3's
  `mass: 1, stiffness: 100, damping: 10`. Passing only `damping` / `stiffness` with v3-sized numbers
  keeps `mass: 4` and makes a very bouncy spring (`.springify().damping(16)` is a ratio of about
  0.13). Use the defaults (`withSpring(v)`, `.springify()`), or set `{ dampingRatio, duration }`
  (`.springify(300).dampingRatio(1)`); only pass `damping` together with `mass` and `stiffness`.
- **Theme:** the app theme switch calls `Appearance.setColorScheme`, so libraries that read the
  color scheme stay in sync.
- **sonner-native (0.27):** action buttons do not close the toast; update it by id in `onClick`
  (`action: undefined` drops the button) or call `toast.dismiss(id)`. `toast.wiggle` is ignored
  for `duration: Infinity` toasts. A toast in a native sheet needs its own
  `<Toaster id="…" fullWindowOverlay={false} />` and `toasterId` on each call. The default
  `visibleToasts={3}` counts toasts at every position together.
- **Warnings from inside a library** put a LogBox banner in recordings. When a warning comes from
  the library's own code and the demos cannot avoid it, silence exactly that message with
  `LogBox.ignoreLogs([...])` at the top of the library's `index.ts`, with a comment saying why.
- **react-native-graph (1.4): every dataset an animated graph switches between must have the same
  number of points.** Skia can only interpolate paths with matching commands; with different counts
  the line jumps instead of morphing. Spread the same count over each time range.
- **react-native-graph (1.4):** give every graph an explicit height and keep it off the card edges
  (`marginHorizontal`), or the line runs into rounded corners. With `enableIndicator`, add
  `verticalPadding` (and more `horizontalPadding` in full-bleed layouts) so the pulsing dot is not
  clipped. `gradientFillColors`, scrubbing, labels and the indicator need `animated`. Scrubbing
  starts after a 300 ms hold unless `panGestureDelay={0}`. Custom `SelectionDot` components render
  inside the Skia canvas, receive shared values, and must be defined at module level. The library
  logs Skia `SkPath` deprecation warnings on Skia 2.6; they are silenced in its `index.ts`.
- **@react-native-community/datetimepicker (9.1):** use `onValueChange` / `onDismiss`
  (`onChange` is deprecated). iOS renders inline (`compact`, `inline`, `spinner`); Android opens
  a dialog, so demos that rely on inline layouts are `platforms: ['ios']` and Android demos use
  `DateTimePickerAndroid.open()`. Remount with `key` when switching `mode` or `display`. The
  compact pill is left-aligned in its frame: `style={{ alignSelf: 'center' }}`.
  `minuteInterval` and `textColor` only work with `display="spinner"`; `accentColor` does not.
- **reanimated-color-picker (5.1):** `ColorPicker` reads `value` only as a starting point and when
  it changes; remount with `key` when switching which children it renders. `setColor()` on the ref
  animates the thumbs but does not fire `onChange`, so animate anything that follows the color
  yourself (`withTiming` on the same shared value). `renderThumb`'s `positionStyle` is typed for
  View, Text and Image at once; cast it to `StyleProp<AnimatedStyle<ViewStyle>>` on an
  `Animated.View`. `Preview` shows the initial and current color side by side unless
  `hideInitialColor`. Inside a scroll view, use the gesture-handler `ScrollView` so slider drags
  do not scroll the page. Pass `inputProps={{ autoCapitalize: 'none' }}` to `InputWidget`, or iOS
  capitalizes hex values.
- **@lodev09/react-native-true-sheet (3.11):** native module, needs a dev build. Don't call
  `TrueSheet.dismissAll()` from `onDemoExit`: leaving the screen already dismisses its sheets, and
  the second dismiss logs "sheet is already dismissed". Fast navigation can still log that and
  "already presented" from the library's own navigation handling; both are silenced in its
  `index.ts`. `draggable={false}` does not hide the iOS grabber; pass `grabber={false}` too. A
  non-dismissible sheet at a tall detent covers the screen edge, so the back swipe can't reach the
  screen underneath; keep the top detent below about 0.8 (or let it be dismissed). Persistent sheets
  (`initialDetentIndex`) only present when their screen is on top: chaining deep links pushes
  screens and leaves the earlier sheet blocking the next, so swipe back between demos. A Metro
  reload while a sheet is presented leaves an orphaned native sheet; relaunch the app. With
  `scrollable`, `scrollToEnd()` is unreliable; use `scrollToOffset({ offset: 99999 })`.
- **react-native-sortables (1.10):** pure JS; haptics turn on by themselves because expo-haptics is
  installed. Items are keyed by `id`, then `key`, then the item itself; pass `keyExtractor` for
  anything else (e.g. a separator string mixed with objects). Buttons inside an item must be
  `Sortable.Touchable`, or the tap fights the long-press drag. `Sortable.Handle mode` only takes
  effect with `customHandle` on the sortable. Live per-item values (rank, scheduled state) come from
  `useItemContext()` shared values, so they update mid-drag without React renders. Drags need a
  long press: with Argent, use `gesture-custom` (Down, a Move at the same point after ~700 ms, then
  the drag), not `gesture-swipe`.
- **@react-native-segmented-control/segmented-control (2.5):** native `UISegmentedControl` on iOS
  (needs a dev build), a JavaScript look-alike on Android and web. `values` accepts images
  (`require`) but the types say `string[]`, so cast; iOS uses them as template images (black on
  transparent, ship @2x/@3x). On iOS 26, `backgroundColor` fills a square behind the pill-shaped
  control: add `style={{ borderRadius: 100, overflow: 'hidden' }}`. `momentary` is iOS only.
- **@react-native-masked-view/masked-view (0.3, maintained at callstack/masked-view):** Expo
  Router already depends on it, so the dev build includes the native code. The mask uses only the
  alpha channel: keep the mask's background transparent and draw shapes in any opaque color.
  `experimental_backgroundImage` gradients work both as the masked content and as the mask (faded
  edges) on iOS. Pastel content behind a mask on a white card barely reads; put it on a dark
  backdrop. Animated masks work on iOS out of the box; Android needs
  `androidRenderingMode="software"`. For tap positions inside a masked card use a Gesture Handler
  tap (`event.x/y` are relative to the view); `locationX` from `onPress` is relative to whichever
  child was touched.
- **react-native-maps (1.27, the version Expo SDK 57 pins):** needs the `react-native-maps` config
  plugin in app.json and a rebuild (`npx expo prebuild -p ios`, then `npm run ios`). iOS uses Apple
  Maps with no key; Android needs a Google Maps key (`androidGoogleMapsApiKey` in the plugin), so
  these demos are `platforms: ['ios']` until a key is added. Pass `userInterfaceStyle` to follow the
  app theme. Tiles stream in, so wait a few seconds before screenshots. `addressForCoordinate` can
  return the string "(null)" for missing parts and fails when rate-limited; filter and handle errors.
  To restyle a custom marker (e.g. selected state), change its `key` rather than turning on
  `tracksViewChanges` for every marker.
- **@react-native-picker/picker (2.11):** native module, needs a dev build. On iOS with the New
  Architecture, `Picker.Item` `enabled` and `color` and `Picker` `enabled` are not wired up natively:
  tint the whole wheel with `itemStyle.color`, spring the wheel back in `onValueChange` for
  unavailable items, and lock it with a wrapper `pointerEvents="none"`. `themeVariant` is only on
  `PickerIOS`. Change the `key` when switching `itemStyle` so the wheel re-measures.
- **@react-native-community/slider (5.2, the version Expo SDK 57 pins):** native module, needs a dev
  build. On iOS 26 with the New Architecture `thumbImage` never shows (local or remote image); use
  `thumbSize` + `thumbTintColor`. `StepMarker` components are centered on the track and drawn above
  the thumb: keep the slider at its default 40 pt height, add no vertical offsets, return `null` for
  the marked step if the thumb should show, and leave ~24 pt below for `renderStepNumber`. React
  Native's `filter` style only supports brightness and opacity on iOS, and `ImageStyle` doesn't type it.
  Give `StepMarker` views `pointerEvents="none"` so they don't sit on top of the slider's touches.
  `tapToSeek` didn't move the thumb on iOS 26 simulator taps (dragging works).
- **react-native-fast-confetti (2.0.2):** pure JS on Skia + Reanimated, no rebuild needed. The
  GitHub README documents `Flake shape` (heart, star, flower, streamer) and `ConfettiPresets`, but
  they are only on `main`, not in the npm release; draw other silhouettes with `svg` / `image`
  textures. Textured flakes ignore `colors`, so make one flake per tint. Changing `count` on a
  mounted component throws "transforms and sprites arrays must have the same length" from Skia
  (seen through Fast Refresh): change its `key` along with the count. A looping
  `<Confetti infinite />` leaves the area empty between rounds; use `<ContinuousConfetti />` for
  anything that should keep falling. The canvas sits at `zIndex: 1`; render it first with
  `containerStyle={{ zIndex: 0 }}` to keep content on top. `restart({ origins })` positions are in
  the container's points (subtract its `measureInWindow` offset from touch `pageX` / `pageY`).
  `simctl recordVideo` can't write to this external volume; record into a temp folder.
- **@gorhom/bottom-sheet (5.2.14):** pure JS, works with Reanimated 4.5. `BottomSheetModalProvider` is
  the library's `RootProvider`, so modals and backdrops cover the header. Sheets default to
  `accessible={true}`, which makes the whole sheet one accessibility element: VoiceOver and Argent
  can't see the buttons inside, so every demo passes `accessible={false}`. `BottomSheetView`
  merges array styles with `StyleSheet.compose`, which keeps only two items: a third (often the
  safe-area padding) is dropped and dynamic sizing measures short, so pass at most two. The
  default `stackBehavior="switch"` unmounts the modal underneath instead of restoring it
  (`onChange(-1)` marks it minimized before `onClose` runs); use `push`. `bottomInset` on
  `BottomSheetFooter` leaves a see-through strip under the footer; pad the footer's own
  background instead, and fade that padding with keyboard-controller's
  `useReanimatedKeyboardAnimation().progress` when the footer holds a `BottomSheetTextInput`.
  Give keyboard sheets `topInset={insets.top}` or the raised sheet slides under the status bar.
  Typing with Argent's `keyboard` tool hides the software keyboard, the input blurs and the keys
  reach React Native's dev shortcuts (`r` reloads); tap the field and use `paste` instead.
  In react-native-maps on iOS, `animateCamera` zooms with `altitude` (`zoom` is Google only).
- **pressto (0.7.0):** pure JS on Gesture Handler's `BaseButton` + Reanimated, no rebuild needed. The
  README on `main` documents a per-pressable `config` prop (`config={{ minScale }}`), but the npm
  release doesn't have it: set `minScale` / `activeOpacity` / `baseScale` on a `PressablesConfig`
  around the pressables instead. `isSelected` means "last pressed in the group"; without a
  `PressablesConfig` (or `PressablesGroup`) around them, every pressto pressable in the app shares one
  group. Selection can't start on an item (there is no initial selected). `withAnimation` returns an
  animation object: return it directly as a style value, never pass it into `interpolateColor`.
  Function `children` run inside the pressable's render; put hooks (`useAnimatedStyle`) in a child
  component and pass the shared values down. Long presses use `onLongPress` with Gesture Handler's
  600 ms default delay (`delayLongPress` isn't in pressto's prop types). With Reanimated 4.5 the
  `isToggled` in `onPress` options is the value from before the press (the worklet's `isToggled` is
  right): keep a React toggle (`setOn((on) => !on)`) for labels and other state.
  **iOS 26 native stack:** the full-width back swipe holds back touch-down for Gesture Handler
  buttons (pressto, `BaseButton`, `RectButton`) until the finger moves or lifts, so a held press only
  animates on release and `onLongPress` never fires (React Native's `Pressable` is unaffected). The
  library `Provider` sets `fullScreenGestureEnabled: false` on the demo screen and restores it on exit.
- **react-native-enriched-markdown (1.1.1):** native module (New Architecture), needs a dev build. There
  is no config plugin: optional features are set in an `"enriched-markdown"` block in the app's
  `package.json` (`enableCodeHighlight`, `enableMath`, `enableVideo`, `codeHighlightLanguages`), read by
  the postinstall download and by `pod install`; change it, then reinstall and rebuild. npm 11 prints an
  `allow-scripts` warning for its postinstall, but the assets still download (check `ios/vendor`). The
  GitHub README documents link pills (`linkPillContent`, `pill` in `linkVariants`) and
  `linkContextMenuItems`, but they are only on `main`, not in the npm release. The library has only
  light colors: pass a dark `markdownStyle` by color scheme (`src/demos/enriched-markdown/styles.ts`).
  On iOS the CommonMark renderer (default flavor) draws an opaque white box behind the text in dark mode
  unless you pass `containerStyle={{ backgroundColor: 'transparent' }}`; GitHub flavor is fine.
  Strikethrough (`~~`), tables, task lists and alerts need `flavor="github"`, and so does block math
  (`$$`). LaTeX is on by default, so `$` pairs in copy (prices) become formulas. Code block lines longer
  than about 38 characters scroll sideways inside a card. `EnrichedMarkdownTextInput` doesn't emit
  `onChangeState` on mount (the toolbar lights up after the first cursor move), and `setValue('')`
  doesn't end an open mention flow (`onEndMention` isn't called), so reset the picker yourself. Pasted
  text doesn't fire `onChangeMention`; to test filtering with Argent, type with the `keyboard` tool.
- **react-native-gifted-charts (1.4.81):** JavaScript on react-native-svg, but its gradient peer is
  native: install `expo-linear-gradient` and rebuild. Axes, rules and labels default to black/grey and
  there is no color scheme prop; the demos spread `useAxisTheme()` (`src/demos/gifted-charts/theme.ts`)
  and pass `frontColor` for default bars, which are black. Pointer charts (`pointerConfig`) lose
  horizontal drags to the iOS 26 full-width back swipe, so the library `Provider` sets
  `fullScreenGestureEnabled: false`. Only `LineChart` animates on data change (`animateOnDataChange`);
  `BarChart` `isAnimated` runs on mount only (change `key` to replay). `PieChart` keeps its focus
  internally: start it with `focusedPieIndex` (changing it later re-focuses) and read it from
  `centerLabelComponent(index)`; the `selectedIndex` / `setSelectedIndex` props don't control it.
  `CandleStickChart` swaps `bullishColor` / `bearishColor` (a candle is "bullish" when it closes
  lower), and `yAxisOffset` shifts its candles up instead of the axis; color candles per item (`color`,
  `barBorderColor`). `RadarChart` with `isAnimated` never draws the polygon, and its grid has a white
  radial gradient unless `gridConfig.showGradient: false`. `stackBorderTopLeftRadius` and per-stack
  `borderTopLeftRadius` don't round stacked bars. `BubbleChart` pads its axes to fit bubbles, so tick
  values come out uneven. With `yAxisOffset`, `maxValue` is measured from the offset. Charts take a
  fixed `width` (the plot area, without the y-axis labels): about 270 fits a showcase card.
- **react-native-animated-glow (3.2.0):** pure JS on Skia + Reanimated, no rebuild needed. The glow,
  the preset's `backgroundColor` and the animated border are drawn by one shader on a canvas *under*
  the children (100 pt larger on every side), so `inside` / `over` glows and the border only show
  where the content is transparent: color the view with `backgroundColor`, not the child's style.
  `inside` and `over` add light on top of that background, so they vanish on white; on light
  surfaces leave `backgroundColor` unset and put the color on `AnimatedGlow`'s `style` (under the
  canvas) instead. White and pastel colors in `inside` / `over` layers render as a dark band on iOS
  (Skia 2.6); use saturated colors. Dark glow colors draw a visible shadow on light screens. With
  glow layers, a single-color `borderColor` isn't drawn at all; pass two of the same color. Colors
  are interpolated without alpha, so fade a layer with `opacity: 0`, never `transparent`. Changing
  the `preset` animates only if its default state has a `transition` (and the layers line up);
  otherwise change `key` to restart it. `isVisible={false}` unmounts the canvas at once (no fade
  out) and leaves the view without background. In a comet (`coverage` < 1 with a `glowSize` list),
  the last size is the head: end the list with 0 or the head is cut off sharply.
- **react-native-swirl (0.1.0):** pure JS on Skia + Reanimated, no rebuild needed. `SwirlBackground` is a
  `View` with the canvas absolutely filling it: give it a size in `style` and round it with
  `borderRadius` + `overflow: 'hidden'`; `children` render on top. It always mounts
  `useAnimatedSensor(ROTATION)` (no warning on the simulator), but `useGyro` does nothing there; drive
  `tilt` from a pan instead. `tilt` and `pointer` are `SharedValue<{ x, y }>`: spring two numeric shared
  values and copy them in with `useAnimatedReaction`. With white text on top, keep the palette's first two
  colors mid-tone; a near-white paint washes it out. The raw shader (`getSwirlEffect()`) needs all 28
  uniforms, built like `swirlUniforms()` in `src/demos/swirl/demos/swirl-text.tsx`.
  **3D tilt on iOS:** a view rotated with `perspective` + `rotateX/Y` is depth-tested against the flat
  views around it, so the half that turns away disappears behind them (a diagonal cut through the
  card, the header title vanishing). Wrap the rotated view in a parent with `overflow: 'hidden'`
  (and padding for the tilt), which flattens it first, and keep shadows off the rotated view.
- **@elik56a/react-native-pickers (1.0.0):** pure JavaScript, no peers, no rebuild; follows
  `useColorScheme()` and needs no provider (`PickersProvider` only for app-wide tokens or one design
  everywhere). Sheets are RN `Modal`s, so they need no host. Pass `darkTheme` whenever a `theme`
  changes surfaces: without it the light overrides are laid over the dark theme too. On iOS, a
  multi-day `Timeline` header collapses to a sliver; give the `dayHeader` slot
  `{ alignItems: 'stretch', height: 44 }` (see `timeline.tsx`). `SelectList` and `SelectPicker`'s
  list are FlatLists: keep `SelectList` out of a scrolling `DemoStage` or React Native warns about
  nested lists. `EmojiPicker` data runs to Emoji 18, which iOS 26.5 can't draw (empty boxes): set
  `maxEmojiVersion={17}` (on `EmojiPickerField` too). Don't `disabled` an `OtpField` while checking
  a code; it blurs and the keyboard closes. `OtpField` and the large `AmountField` type into a
  fully transparent input, which iOS never routes taps to: once the keyboard is closed, tapping
  the boxes or the amount doesn't reopen it. Wrap them in a `Pressable` that changes their `key`
  and pass `autoFocus` (see `otp-field.tsx`). Sheets avoid the keyboard by lifting the whole
  sheet: a searchable sheet at the default 80% height (country, language, time zone, currency,
  a long `SelectPicker`) pushes its search field off the top. Pass
  `sheet={{ sheetProps: { height: 0.5 } }}`. Numbers and times follow the device locale (the simulator writes `$1 250` and
  24-hour times), and Hermes ignores `currencyDisplay: 'narrowSymbol'`: use `getCurrency(code).symbol`.
  Late in a month, calendars with `minDate={today}` open on a month of crossed-out days; open them a
  week ahead with `initialMonth`. A `TimeRangePickerField` with no value opens its sheet at the
  current minute while the wheels show the nearest `minuteInterval` step.
- **react-native-shader-orbs (0.1.0-alpha.4):** needs `react-native-webgpu` (config plugin + dev
  build; its Dawn binaries download during the Xcode build). Upstream tests Android only. The
  shaders are XorDev's, non-commercial with attribution (line in every header). With the React
  Compiler, keep the `live` object in a ref and read `ref.current` only inside the `live` callback,
  handlers and effects (`useRef(...).current` during render fails lint).
- **@mathnotes/mobile-ink (0.3.14): blocked.** Its C++ engine is written against Skia 2.2.12 and
  edits `SkPath` in place (`moveTo`, `lineTo`, `addRect`, `transform`…). Skia in
  @shopify/react-native-skia 2.6 removed those methods (paths are immutable; edit through
  `SkPathBuilder`), so the pod fails to compile: ~130 call sites in 14 files. Not installed until
  upstream supports Skia 2.6 or a port is agreed.
- **react-native-credit-card-input (1.0.0):** pure JavaScript (card-validator and react-native-flip-card,
  no warnings on React Native 0.86), no rebuild. The inputs are uncontrolled: there is no `value` prop,
  so a demo can't start filled; type on camera. All text defaults to black: pass `labelStyle` /
  `inputStyle` colors for dark mode. `LiteCreditCardInput`'s last-four digits ignore `inputStyle` and
  stay black, which barely shows on dark surfaces. `CreditCardInput` doesn't move focus between fields
  (the lite input does), and Visa accepts up to 19 digits. `CreditCardView` rounds its view but not
  `imageFront` / `imageBack`: clip with `style={{ borderRadius: 10, overflow: 'hidden' }}`. Its text is
  always white at 50%, so card art must be dark. Every card uses the same grey; stacked cards need a
  shadow to separate. With Argent, the `keyboard` tool types faster than the lite input's automatic
  focus change and loses the next digits; tap the on-screen keys (or pause and tap the field) instead.
- **react-native-confirmation-code-field (9.0.1):** pure JavaScript, no rebuild; needs React 19. It
  draws nothing itself: every look is `renderCell`. Its input sits over the cells at opacity 0.015,
  so iOS still routes taps to it (unlike the Pickers `OtpField`). Put cell borders and the
  `getCellOnLayoutHandler(index)` `onLayout` on a View around the Text (single-side borders on Text
  break on iOS). For `useClearByFocusCell` with extra logic in `onChangeText` (status resets), pass
  that handler as `setValue` too, or a tap-to-trim skips it. `textContentType="password"` adds the
  iOS Passwords bar above the keyboard; leave it off for PIN demos. `showSoftInputOnFocus={false}`
  hides the system keyboard for an in-app keypad while `isFocused` keeps working.
- **react-native-fast-shimmer (1.3.5):** pure JavaScript on Reanimated and react-native-svg, no rebuild.
  A `Shimmer` without a `ShimmerProvider` above it never moves. Make the `Shimmer` the bone (size,
  corners and grey through its `style`; it clips itself) rather than a child filling a wrapper view:
  each band is offset by the shimmer's x inside its parent, so wrapped shimmers (always x 0) flash in
  step while siblings share one sweep. It measures its width once. Band colors must be hex or
  `'transparent'`: anything else logs "Unsupported color format". The provider's `gradientConfig`
  overrides every shimmer's own colors and angle. The band is a box with hard sides as wide as the
  shimmer: a tilted gradient (`gradientStart` / `gradientEnd`) must stay transparent at the box's
  left and right edges, so keep the tilt gentle (`end: { x: 1, y: 0.25 }`) and pad with transparent
  stops; corner to corner with three stops shows straight cuts. The default white band glares on
  dark surfaces; pass a translucent one (`#FFFFFF1F`). `duration` changes don't restart a running
  provider; remount it with `key`.
- **react-native-tree-multi-select (3.0.7):** JavaScript only; needs `@shopify/flash-list` (2.x) and
  `@expo/vector-icons` (the arrow and checkbox icons; it falls back to react-native-vector-icons).
  Give the tree a parent with a fixed height. The default label and caret are hard-coded black:
  pass `checkBoxViewStyleProps.textProps` (include `numberOfLines`; it replaces the default) and an
  `ExpandCollapseIconComponent` in the theme color. The built-in checkbox row is memoized on value
  and text only, so style props apply on mount. Giving `TreeView` a different `data` tree
  re-initializes it (checks and expansion reset to `preselectedIds` / `preExpandedIds`); after a
  drag, feed back exactly `moveTreeNode(prev, …)` (it is recognized and skipped), and for undo keep
  the tree uncontrolled and call `ref.moveNode`. During a drag the overlay floats two rows above the
  finger (`dragOverlayOffset: -2`) and the drop lands where the overlay is, so with Argent's
  `gesture-custom` aim the finger about two rows below the target. Clearing a search collapses the
  tree to its top level. Custom rows ignore `indentationMultiplier` (indent by `level` yourself).
- **Another project's Metro on port 8081:** the dev build always asks 8081, and saved bundler
  settings get reset. Start this project's Metro on another port (`npx expo start --port 8090`) and
  launch with a launch argument, which overrides saved settings:
  `argent run launch-app --args '{"udid":"…","bundleId":"dev.nativebloom.demos","launchArgs":["-RCT_jsLocation","localhost:8090"]}'`.
