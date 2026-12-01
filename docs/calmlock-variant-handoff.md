# CalmLock: app-variant handoff

Self-contained brief for an agent picking up this work. Read `CLAUDE.md`, `docs/DESIGN.md` and `docs/sat-engine-expansion.md` first.

## 1. What we are building

**CalmLock** is a second app built from this repo: an app blocker in the "push-ups to unlock" / "pray to unlock" genre. When the user opens a blocked app (Instagram, TikTok…), they answer 1–3 real SAT Math questions at Digital SAT pace to earn 5–15 minutes of access.

- Same codebase as CalmExam, built as an **app variant** (`APP_VARIANT=calmlock`): its own name, icon, bundle ID, store listing and RevenueCat app, sharing the engine, theme, components and stores.
- CalmExam must keep building and behaving exactly as today when `APP_VARIANT` is unset.

### Why (research summary, Dec 2026)
- The category works: Opal is estimated at ~$400–500K/month from ~200K downloads/month, priced $60–100/yr. Push-up clones are small (5–10K downloads).
- "Math to unlock" is crowded (NumLock, MathBlocker, DrillLock, MathBrain, BrainGate, Mathunlock), but they all use mental arithmetic or puzzles at $3–7/month. **Nobody uses real exam questions tied to a score goal.** That is the positioning: "Every unlock is one real SAT question."
- Parents of teens are a buyer segment (kids' unlock apps like Ejuu sell to them).
- Digital SAT Math (Bluebook): 44 questions, 2 adaptive modules × 22 questions × 35 min, so **~95 s per question**. ~75% four-option multiple choice, ~25% typed answers (SPR). Desmos is built in.
- IELTS is a later content pack (vocabulary, True/False/Not Given, gap-fill). Out of scope here.

## 2. Repo facts you need

| Thing | Where / value |
|---|---|
| Expo config | `app.json` (static). Name `CalmExam`, slug `calmexam`, owner `man0l`, scheme `calmexam` |
| Bundle IDs | iOS and Android both `com.balkanbit.calmexam` |
| Apple team | `UTVHQM5W5U` (in `.github/workflows/ios-signing.yml`) |
| Config plugins | `plugins/withoutPushEntitlement.js`, `withNativeDebugSymbols.js`, `withR8Optimization.js` |
| EAS profiles | `eas.json`: `development`, `preview`, `production`. CI does **not** use EAS Build: it runs `expo prebuild` + `xcodebuild` / `gradlew` |
| iOS CI | `.github/workflows/ios-signing.yml`, which hardcodes bundle ID and the provisioning profile name `CalmExam App Store` and derives the Xcode workspace name from `expo.name` |
| Android CI | `.github/workflows/android-release.yml`, which hardcodes `ANDROID_PACKAGE_NAME: com.balkanbit.calmexam` |
| Release scripts | `scripts/asc-release.mjs` (already reads `BUNDLE_ID` env), `scripts/revenuecat-setup.mjs` (hardcoded `BUNDLE_ID`) |
| Env keys | `EXPO_PUBLIC_REVENUECAT_KEY`, `EXPO_PUBLIC_REVENUECAT_IOS_KEY`, `EXPO_PUBLIC_REVENUECAT_TEST_STORE_KEY`, `EXPO_PUBLIC_APPSFLYER_DEV_KEY`, `EXPO_PUBLIC_API_BASE_URL` |
| Entitlement | `ENTITLEMENT_ID = 'pro'` in `src/services/purchaseCommon.ts` |
| Root | `App.tsx`: providers (`Profile`, `Progress`, `Subscription`), onboarding vs `RootNavigator`, demo handling, `testID="screen-ready"` |
| Navigation | `src/navigation/RootNavigator.tsx` (stack: `Tabs`, `Session`, `EditPlan`, `Reminder`), `types.ts` |
| Demo states | `src/services/demoIds.ts` (`APP_DEMO_IDS`, `ONBOARDING_DEMO_IDS`), `src/services/demoSeed.ts` |
| Storage keys | `src/services/storage.ts` (`STORAGE_KEYS`) |
| Question selection | `src/services/practice.ts` (`buildTodaySession`, `weakestTopics`, `randomSeed`) |
| Engine API | `src/engine/index.ts`: `generate`, `generateSet`, `templatesFor`, `topicsFor`, `Rng`; `Template.difficulty` is 1, 2 or 3 |

## 3. Hard rules (from CLAUDE.md, apply here)

- TypeScript only, no code comments, theme tokens only (`src/theme/`).
- **Engine is read-only from the app.** Build unlock selection in `src/services/`, on top of the engine's public API. If SPR (typed answers) is needed, that is a separate engine task (`docs/sat-engine-expansion.md` Phase 1). Do not do it here.
- Every screen works on web (`.web.ts` siblings for native-only code). Use `services/confirm`, not `Alert`.
- Pre-permission screens use a neutral **"Continue"** button, never "Allow".
- Teal = interactive, amber = premium (max once per screen), wrong = soft rust, no full-screen red, no confetti.
- **No countdown pressure.** For timed unlocks: a calm pace ring filling toward 95 s, never a red ticking clock. Running over the time never blocks the unlock; it only reduces bonus minutes. A wrong answer shows the engine's solution steps, then a fresh question. Never trap the user in a loop.
- Keep `?demo=<id>` states and `data-testid="screen-ready"` working.

## 4. Tasks (do in order, one PR each)

### Task 1: Variant plumbing (no behaviour change for CalmExam)

1. Add `app.config.ts` next to `app.json`. Expo passes the parsed `app.json` in as `config`, so only override what differs:
   - `APP_VARIANT` env: `'calmexam'` (default) or `'calmlock'`.
   - For `calmlock` override: `name: 'CalmLock'`, `slug` (confirm with user; a new EAS project may be needed), `scheme: 'calmlock'`, `ios.bundleIdentifier` / `android.package` (proposed `com.balkanbit.calmlock`, **confirm with user**), `icon`, `android.adaptiveIcon`, splash, `web.name`, and the ATT permission string mentioning CalmLock.
   - Set `extra.variant` for both variants.
   - Keep every existing plugin. The Screen Time plugin goes in only for `calmlock` (Task 3).
2. Add `src/services/variant.ts`, exporting `APP_VARIANT: 'calmexam' | 'calmlock'` and `isLock`, read from `Constants.expoConfig?.extra?.variant` with fallback `'calmexam'`.
3. `eas.json`: add `lock-development`, `lock-preview` and `lock-production` profiles that set `"env": { "APP_VARIANT": "calmlock" }`.
4. `package.json` scripts: `"start:lock": "APP_VARIANT=calmlock expo start"`, `"web:lock": "APP_VARIANT=calmlock expo start --web"`.
5. Placeholder assets for CalmLock under `assets/calmlock/` (icon, adaptive icon, splash). `scripts/generate-assets.ts` may be adaptable.
6. Verify: `npx expo config --type public` with and without `APP_VARIANT=calmlock` shows the right name and bundle IDs; all four checks in CLAUDE.md pass; CalmExam's `npx expo export --platform web` output is unchanged in behaviour.

### Task 2: Unlock challenge, pure JS, works on web

1. `src/services/unlock.ts`:
   - `buildUnlockPack(exam, weak: Topic[], count, seed): Problem[]` reuses the `weakestTopics` / `generate` patterns from `practice.ts`. Prefer `difficulty` 1–2 and `style !== 'frq'` (solvable in your head in ~95 s, no Desmos on the unlock screen).
   - `PACE_SECONDS = 95`.
   - `minutesEarned({ correct, total, secondsUsed })`: base unlock minutes (setting, default 10) plus a small bonus for on-pace answers. Never zero if all answers are correct.
2. `src/store/UnlockContext.tsx` (AsyncStorage-persisted; add `unlock: 'calmexam-unlock-v1'` to `STORAGE_KEYS`) with:
   - settings: questions per unlock (1–3), unlock minutes (5/10/15)
   - daily counters: unlocks, emergency unlocks used
   - `unlockedUntil`
3. Components: `PaceRing` (svg, theme tokens; fills, never counts down in red). Reuse `PromptCard`, `OptionButton`, `SolutionCard`.
4. `src/screens/lock/UnlockChallengeScreen.tsx`: questions → result ("Instagram unlocked for 10 min") → done. Record answers into `ProgressContext` so CalmExam-style stats still grow. Include **Emergency unlock**: a 30 s calm wait, limited per day.
5. Navigation: add an `Unlock` stack route. In the `calmlock` variant, the home tab is a Lock Home showing blocked apps, today's unlocks and "questions answered instead of scrolling". Reuse `Practice`, `Progress` and `Settings` tabs.
6. Add demo id `unlock` to `APP_DEMO_IDS` and `demoSeed.ts` so CI screenshots can capture it on web.
7. Deep link: `calmlock://unlock?app=<token>` opens the challenge (React Navigation `linking`).

### Task 3: iOS Screen Time spike (needs a physical iPhone and a dev build)

Goal: prove **block, then notification, then solve, then a timed unlock that reliably re-blocks**.

- Library: `react-native-device-activity` (Expo config plugin; needs a dev client) or `expo-app-blocker` (has `temporaryUnlock(minutes)`). Evaluate both and pick one.
- Native pieces, added only in the `calmlock` variant:
  - entitlement `com.apple.developer.family-controls`
  - App Group `group.com.balkanbit.calmlock`, which must match in the app and every extension
  - extensions: DeviceActivityMonitor (re-block when the window ends), ShieldConfiguration (shield text/colours), ShieldAction (button tap)
- Flow:
  1. Pre-permission screen ("Continue") requests `AuthorizationCenter.requestAuthorization(for: .individual)` (iOS 16+).
  2. The user picks apps with FamilyActivityPicker and the selection is stored in the App Group.
  3. Block the selected apps with ManagedSettingsStore.
  4. When the user taps the shield button, ShieldAction posts a **local** notification "Tap to earn 10 minutes" that deep-links to `calmlock://unlock`. Extensions cannot open the app directly. Local notifications don't need the push entitlement, so `withoutPushEntitlement` stays.
  5. On success, clear the shield and start a one-off DeviceActivity schedule for N minutes; `intervalDidEnd` re-applies the shield.
  6. **Fallback:** forums report `intervalDidEnd` not firing for one-off schedules on iOS 26. Also re-block on app foreground or launch when `now > unlockedUntil`, and with a threshold event.
- Web and Android: `src/services/blocker.ts` (native) plus `blocker.web.ts` (no-ops; setup screen says "Available on iPhone").
- Apple: request the **Family Controls (Distribution)** entitlement for the app and each extension bundle ID early. Approval takes time, and TestFlight builds without it ignore DeviceActivity events.
- Report: a short findings note in `docs/` (what worked, re-block reliability, chosen library).

### Task 4: Release plumbing

- `ios-signing.yml` / `android-release.yml`: add a `variant` input (`calmexam` | `calmlock`) that sets `APP_VARIANT`, bundle ID, provisioning profile names (one per extension for CalmLock) and secrets (`CALMLOCK_REVENUECAT_IOS_KEY` etc., mapped onto the existing `EXPO_PUBLIC_*` names).
- `scripts/revenuecat-setup.mjs`: read `BUNDLE_ID` from env like `asc-release.mjs` does.
- RevenueCat: separate apps for CalmLock iOS and Android under the same project, entitlement `pro`. Proposed pricing: $5.99/month or $39.99/year, 7-day trial (confirm with user).
- AppsFlyer: a new app entry per bundle ID.

### Task 5 (later, Android blocker)

Use UsageStats + a foreground service + an overlay launching the challenge. **Avoid AccessibilityService**: Google Play tightened that policy in January 2026, and apps that rely on it risk removal.

## 5. Free vs Pro (CalmLock)

- Free: 1 blocked-app group, fixed 10-minute unlock, unlimited questions, 3 "Explain my mistake" per day.
- Pro: schedules, multiple groups, custom unlock length, parent setup on a teen's device (Family Sharing child authorization), full stats, unlimited explanations.

## 6. Open questions for the user (ask before Task 1 merges)

1. Final name and bundle ID (`com.balkanbit.calmlock`?).
2. Same EAS project/slug or a new one?
3. Pricing and trial length.
4. Should CalmLock also include the CalmExam study plan and onboarding (exam date, placement), or start straight at app-blocking setup?

## 7. Checks (every task)

```
npx tsc --noEmit
npx expo lint
npm run verify:engine
npx expo export --platform web
APP_VARIANT=calmlock npx expo export --platform web
```
