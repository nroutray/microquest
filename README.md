# MicroQuest

**Level up your real life, one tiny quest at a time.**

Spin a wheel, get a micro-challenge you can finish in under a minute, earn XP, build a streak,
and grow a five-attribute "Life Avatar". Plus a task tracker with reminders that actually fire.

Built with Expo SDK 57 (React Native 0.86, Expo Router, TypeScript). Fully offline —
no accounts, no servers, no data leaves the device.

---

## Stack

| Area | Choice |
| --- | --- |
| Framework | Expo SDK 57 + React Native 0.86 |
| Navigation | Expo Router (headless `expo-router/ui` tabs) |
| Storage | `@react-native-async-storage/async-storage` (local only) |
| Animation | `react-native-reanimated` v4 + `react-native-svg` |
| Reminders | `expo-notifications` (local notifications, no push) |
| Build/Release | EAS Build + EAS Submit |

## Project layout

```
src/
  app/                 # Expo Router routes
    _layout.tsx        # providers + custom tab bar
    index.tsx          # Spin (core loop)
    tracker.tsx        # Tasks + reminders
    profile.tsx        # Life Avatar, stats, history, reset
  components/          # ui-kit, spin-wheel, tab-button
  data/quests.ts       # 70+ quests across 5 categories
  lib/
    progression.ts     # levels, streaks, adaptive quest picker
    notifications.ts   # local notification helpers
  state/
    store.tsx          # profile: XP, level, streak, stats, spins
    tracker.tsx        # tasks
scripts/               # icon generation, screenshots, smoke test
store-assets/          # Play Store screenshots
```

## Core mechanics

- **10 spins/day.** Refills automatically at local midnight.
- **XP and levels.** Curve defined in `LEVEL_THRESHOLDS`; ranks from Novice to Legend.
- **Streaks.** +10 XP at 3 days, +25 XP every 7 days, +150 XP every 30 days.
- **Five attributes.** Strength, Wellness, Discipline, Knowledge, Career.
- **Adaptive difficulty.** Completing a quest nudges that category harder (+0.12);
  skipping drops it fast (-0.35), so the app stops asking for things you reject.
  Quest selection is weighted toward your current difficulty and damps recent repeats.

---

## Local development

```powershell
npm install
npm start            # then press 'a' for Android, or scan the QR with Expo Go
```

Quality gates:

```powershell
npm run typecheck    # tsc --noEmit
npm run build:web    # production bundle
npm run serve:web    # serve it on :8099 (separate terminal)
npm run test:smoke   # 20-check browser smoke test of the whole app
```

Regenerate branding assets:

```powershell
npm run assets:icons        # app icons + store icon + feature graphic
npm run assets:screenshots  # 1080x2160 Play Store screenshots
```

> The smoke test and asset scripts drive Microsoft Edge via `playwright-core`.
> Install it on demand: `npm install --no-save playwright-core`.

---

## Shipping to Google Play

### 0. One-time prerequisites

1. **Google Play Developer account** - US$25 one-time at
   <https://play.google.com/console/signup>. Verification can take a few days, so start now.
2. **Expo account** - free at <https://expo.dev/signup>.
3. Install the CLI: `npm install -g eas-cli`

> You do **not** need Android Studio or a local Android SDK. EAS builds in the cloud.

### 1. Link the project to EAS

```powershell
eas login
eas init          # writes extra.eas.projectId into app.json
```

### 2. Build a test APK and try it on your phone

```powershell
eas build --platform android --profile preview
```

This produces an installable `.apk`. Download it on your Android phone and confirm:

- the spin loop, XP, and streak work,
- reminders fire when a task comes due (grant the notification permission prompt),
- reset clears progress.

### 3. Build the Play Store bundle

```powershell
eas build --platform android --profile production
```

This produces an `.aab` (Android App Bundle), signed with a Google-Play-compatible upload key
that EAS generates and stores for you. **Never lose this key** - back it up with
`eas credentials`.

### 4. Create the Play Console listing

In <https://play.google.com/console> create the app, then fill in:

| Field | Value |
| --- | --- |
| App name | MicroQuest |
| Short description | Level up your real life, one tiny quest at a time. |
| Category | Health & Fitness (or Productivity) |
| Package name | `com.microquest.app` |

Assets are ready:

- **App icon** - `assets/images/store-icon.png` (512x512)
- **Feature graphic** - `assets/images/store-feature-graphic.png` (1024x500)
- **Phone screenshots** - `store-assets/screenshots/*.png` (1080x2160, need at least 2)

Then complete the required declarations:

- **Data safety** - MicroQuest collects **no data**. Everything is stored locally with
  AsyncStorage, there is no analytics SDK, no account, and no network calls.
- **Content rating** questionnaire - answer honestly; this app rates as Everyone.
- **Privacy policy** - required by Play even for zero-data apps. Host a short page stating
  that the app stores all data locally on the device and transmits nothing.
- **Target audience** - 13+ recommended (avoids extra child-safety requirements).
- **Ads** - none.

### 5. Upload and roll out

```powershell
eas submit --platform android --profile production
```

Or upload the `.aab` manually in Play Console. Recommended path:

1. **Internal testing** - instant, up to 100 testers, no review wait. Start here.
2. **Closed testing** - Google requires a period of closed testing with real testers
   before a personal developer account can publish to production. Check the current
   requirement in your Play Console, as it applies to recently created accounts.
3. **Production** - full public release.

### 6. Shipping updates

- **JS-only changes** (new quests, copy, UI tweaks): `eas update --branch production`
  pushes over the air without a Play review.
- **Native changes** (new native module, permissions, SDK upgrade): run
  `eas build --profile production` again. `autoIncrement` in `eas.json` handles
  `versionCode` for you.

---

## Shipping to the Apple App Store

The same codebase runs on iOS - no code changes needed. The iOS bundle is verified
to build, and the app icon is already 1024x1024 with no alpha channel, which Apple
requires.

What differs from Android:

| | Google Play | Apple App Store |
| --- | --- | --- |
| Account cost | US$25 once | US$99 **per year** |
| Mac required | No | No - EAS builds on macOS in the cloud |
| Review time | Hours to ~2 days | Usually 1-3 days |
| Test track | Internal testing | TestFlight |

Steps:

```powershell
eas build --platform ios --profile production
eas submit --platform ios
```

You will be asked to sign in with your Apple ID; EAS creates and stores the
certificates and provisioning profiles for you.

Notes specific to iOS:

- The bundle identifier is already set to `com.microquest.app` in **app.json**.
- Local notifications need no extra entitlement, but iOS shows the permission
  prompt the first time a reminder is scheduled - the app already handles a
  denied response gracefully.
- To test before release, use **TestFlight**: `eas submit --platform ios` then
  invite testers from App Store Connect.
- Apple's review is stricter than Google's about apps that look unfinished, so
  ship it with the full quest library and polished screenshots.

---

## Roadmap after v1

Deliberately excluded from v1 to keep the loop tight:

1. Quest timer with a "start" button for timed quests (planks, wall sits).
2. Skill trees that visibly unlock nodes as attributes rise.
3. Shareable daily summary card (the viral hook).
4. Premium tier: unlimited spins, category packs, AI-generated personal quests.
5. Widgets and a daily reminder to take the first spin.

## Known notes

- Local notifications are Android/iOS only. On web, tasks still track and show an
  overdue state, and the UI says so.
- The static web export logs a React hydration warning (#418) because reminder times are
  rendered from `Date.now()`. This is web-SSR only and has no effect on the Android app.
