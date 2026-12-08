# CalmLock: iOS Screen Time spike (Dec 1, 2026)

Task 3 from the CalmLock brief (SLA-1806), built on `feat/calmlock-variant` (PR #11). Branch: `feat/calmlock-screentime`, merged into #11 as PR #14 on 2026-12-02, then into `main` with #11.

Status: **code wired, config verified, not yet run on a device.** Screen Time APIs only run on a physical iPhone, and signing needs the Apple Developer portal work listed under "What a human has to do". Until that is done, treat everything under "On device" as untested.

## Library choice: `expo-app-blocker`

| | `expo-app-blocker` 0.1.79 | `react-native-device-activity` 0.6.1 |
|---|---|---|
| Last release | Nov 19, 2026 | Feb 19, 2026 |
| Expo config plugin | Yes. Creates the 3 extensions (via `@bacons/apple-targets`), App Group, entitlements and privacy manifest | Yes, but you write more of the extension logic yourself |
| Shield copy and colors | Plugin options (title, subtitle with `{appName}`, buttons, colors, blur, icon) | Set at runtime through UserDefaults action configs |
| Shield button → local notification | **Built in** (ShieldAction posts a notification and sets a "pending unlock" flag in the App Group) | You build it from generic shield actions |
| Timed unlock that re-blocks | **Built in** (`temporaryUnlock(min)`; the DeviceActivityMonitor extension re-shields) | You build it from DeviceActivity schedules and events |
| App picker | Inline `FamilyActivityPickerView` and a modal `presentFamilyActivityPicker()` | Inline and modal |
| Android | Usage stats, foreground service and overlay (not used yet, see below) | iOS only |

We chose **expo-app-blocker** because it already ships three of the four pieces this task needs (ShieldAction notification, timed re-block, picker). `react-native-device-activity` is more flexible, but we'd be rebuilding the same loop by hand. If we later need per-app rules or schedules, revisit it.

## How the loop works

```
Onboarding "permission" step ── Continue ──► FamilyControls authorization (.individual)
                                          └► notification permission (needed for the shield notification)
Onboarding "apps" step: Apple's FamilyActivityPicker inline ── Lock N apps ──► setBlockConfiguration
                                                                                       │
User opens Instagram ──► CalmLock shield ("Locked for now", "Earn time")                │
   └─ Earn time ──► ShieldAction extension: sets pendingUnlock + posts "Your question is ready"
                     │
   tap notification ─┴► CalmLock opens ──► useShieldTaps drains pendingUnlock ──► Unlock screen
                                                                                     │
Correct answers ──► recordUnlock(min) ──► temporaryUnlock(min) (shields lift)       │
   └─ minutes run out ──► DeviceActivityMonitor re-shields (native)
                      └─► foreground fallback: on timer or app foreground, if unlockedUntil has passed, relockApps()
Trial starts on the paywall ──► local reminder 2 days before the trial ends (18:00)
```

### Files

| File | What it does |
|---|---|
| `app.config.ts` | CalmLock only: `appleTeamId`, Family Controls and App Group entitlements, the `expo-app-blocker` plugin with the Night shield copy, EAS `appExtensions`, Android strip plugin. Both variants: removes `aps-environment` (we only use local notifications) |
| `src/services/blocker.ios.ts` / `blocker.ts` | Thin wrapper (`requestScreenTime`, `pickBlockedApps`, `unlockFor`, `relockNow`, `takeShieldTap`, `onShieldTap`). `blocker.ts` is the no-op for Android and web. `canBlock` is false in CalmExam |
| `src/services/notify.ts` / `notify.web.ts` | Notification permission and the trial reminder |
| `src/hooks/useShieldTaps.ts` | When the app starts, comes to the foreground or gets the Darwin "pending unlock" signal, it navigates to `Unlock` |
| `src/store/UnlockContext.tsx` | Calls `temporaryUnlock` on unlock or emergency. Re-blocks with `relockApps` when the wall-clock window ends (timer, app foreground, cold start) |
| `src/screens/lock/LockOnboarding.tsx` | Continue requests Screen Time, then notifications. A fourth privacy bullet explains the notification (iOS only) |
| `src/screens/lock/AppsStep.tsx`, `LockAppsScreen.tsx`, `ui/AppChooser(.ios).tsx` | "Which apps pull you in?" for onboarding and for Rules → Change. iOS embeds Apple's picker (dark) in our screen; web and Android keep our grid. "Lock N apps" saves; free users can't save more than one app or any category |
| `modules/locked-apps/` (local Expo module, iOS) and `ui/LockedApps(.ios).tsx` | `LockedAppsView` draws the locked apps' real icons and names with Apple's `Label(token)` in dark mode, for Home, Rules and the Unlock screen. CalmLock never sees the names |
| `src/screens/lock/LockPaywall.tsx`, `src/store/SubscriptionContext.tsx` | `subscribe` now returns whether it succeeded. On success the paywall schedules the trial reminder |

### Deep link `calmlock://unlock`

`App.tsx` already maps `calmlock://unlock` to the `Unlock` screen (PR #11). The library's shield notification doesn't carry a URL; its payload is `{ link: "/unlock" }`. That's fine: tapping it opens CalmLock, and `useShieldTaps` reads the pending flag and goes to `Unlock`. The URL scheme still works from Safari or Shortcuts (`calmlock://unlock`) for manual tests.

Apple doesn't let a shield open the parent app directly. The notification is the only supported way to get there, so **if notifications are denied, "Earn time" does nothing visible**. The shield subtitle still tells the user to answer a question, and opening CalmLock by hand still works.

## Decisions and caveats

1. **What 10 minutes means.** `temporaryUnlock` on iOS is a *usage* budget: it only counts down while a blocked app is in the foreground, re-shields in roughly 30-second steps, and clears at midnight. Our home screen and the rule ("Get 10 minutes, it locks again on its own") are *wall-clock*. The foreground fallback re-blocks when the wall-clock window ends, so the real limit is whichever runs out first. That matches what the screens promise and stops users from banking minutes. If the board prefers usage minutes ("10 minutes of Instagram"), drop the fallback and change the copy.
2. **Stale pending flag.** If a user taps "Earn time", ignores the notification and opens CalmLock hours later, they land on the Unlock screen. That's acceptable for now. A timestamped flag would fix it but needs a patched extension.
3. **Trial reminder** is scheduled on any successful purchase from the CalmLock paywall, even if the store didn't grant a trial (for example, a returning user). Before launch we should check `periodType === 'TRIAL'` from RevenueCat.
4. **Android is off for now.** On Android the library starts a foreground service as soon as the module loads, and its manifest adds `QUERY_ALL_PACKAGES`. That would also land in **CalmExam** (Play policy risk). So `package.json` excludes it from Android autolinking, and `app.config.ts` blocks its permissions and strips its service and boot receiver from the CalmLock manifest. Verified with `expo config --type introspect`: CalmExam's Android permissions and iOS entitlements are identical to PR #11. CalmLock Android gains `POST_NOTIFICATIONS` and loses `SYSTEM_ALERT_WINDOW`.
5. **CalmExam iOS** links the native module but never calls it (`canBlock` is false), has no Family Controls entitlement, and its entitlements stay empty (`aps-environment` removed).
6. `/targets/` is generated by the plugin each time the config is read, so it's gitignored.
7. **Free vs Pro (board decision, 2026-12-01: ScrollToll model).** Free locks **one app** at a fixed **10 minutes** (`FREE_APP_LIMIT`, `FREE_UNLOCK_MINUTES`). Pro locks any number of apps and categories and unlocks the 5 and 15 minute lengths. Locking no longer needs the trial: Home drops the "Locking is paused" card and free users get a quiet "Lock more apps with Pro" link. Enforcement with opaque tokens: `pickBlockedApps(maxApps)` refuses to save Apple's selection when it has more than one item or any category, since a category is many apps (ScrollToll and Opal both make categories Pro-only), and onboarding asks the user to tick a single app or see Pro. Our own grid replaces the selection in onboarding and opens the paywall in Unlock rules. The effective length is `unlockMinutesFor(pro, chosen)`, so a lapsed Pro user drops back to 10 minutes. Not handled yet: a lapsed Pro user keeps every app Apple already blocks until they re-pick.
8. **App picking (board decision, 2026-12-02: Opal style).** One step: Apple's picker is embedded in "Which apps pull you in?" (`FamilyActivityPickerView`, `theme="dark"`), and our own grid only remains on web and Android, where there is no Screen Time. The button counts `totalApps`/`totalCategories` live, so the free limit is enforced before saving, not after. The selection (`selectionData`) and count are stored in `UnlockContext` so Rules → Change reopens the picker with the current picks. On iOS we no longer know app names, so copy says "your app" / "your apps" (`lockedAppName`, `appIs`), and Home, Rules and the Unlock screen show Apple's icons through our own `LockedAppsView`, because the library's `BlockedAppsNativeList` is a hardcoded white card. Apple only lets `Label(token)` icons be resized with `scaleEffect` (they render at about 25 pt), so the 48 pt tiles may look slightly soft; check this on a device. Research (2026-12-01): Competitor research for the board: one sec is the only checked app with its own list before Apple's (because of its Shortcuts setup). Opal, Brick and Refocus show a short explainer, then Apple's picker, often inside their own sheet. Opal, Jomo, Unrot, ScreenZen and Clearspace show the real app icons on Home after picking (Apple's `Label(token)`); Brick and Freedom show "3 apps". `expo-app-blocker` 0.1.79 already exports `FamilyActivityPickerView` (inline picker, returns `totalApps`/`totalCategories`/`selectionData`) and `BlockedAppsNativeList` (real icons and names via `Label(token)`, but hardcoded light styling that would need restyling for Riverstone). Its sheet picker also appends an undeclared `type: "summary"` item, which `pickBlockedApps` filters out.

## What a human has to do (blocks the device test)

**Done through the App Store Connect API (2026-12-01):** the 4 App IDs are registered (iOS) with App Groups enabled.

| Bundle ID | ASC id |
|---|---|
| `com.balkanbit.calmlock` | `67ZJXCK8CS` |
| `com.balkanbit.calmlock.DeviceActivityMonitor` | `7KRW2UT9K9` |
| `com.balkanbit.calmlock.ShieldAction` | `X6WXCL7B9D` |
| `com.balkanbit.calmlock.ShieldConfiguration` | `2W35R3VLRC` |

The API can't do the rest. It has no App Group endpoint, and `FAMILY_CONTROLS` isn't an accepted `capabilityType` for writes (it does show up on reads).

Status on 2026-12-01, read back through the API: `FAMILY_CONTROLS` and `APP_GROUPS` are on all 4 App IDs. The App Group assignment is confirmed by the CI profiles: each one carries `group.com.balkanbit.calmlock` and `com.apple.developer.family-controls`.

1. **Apple Developer portal, team UTVHQM5W5U:** create the App Group `group.com.balkanbit.calmlock` and assign it to all 4 App IDs (App Groups → Configure). Tick Family Controls on all 4. Done by the board.
2. **Family Controls (Distribution):** request `4S6UABWYNJ`, submitted 2026-12-01. **Apple granted it the same day**, at account level ("you can now configure this capability for eligible apps"). On each App ID, choose the Distribution variant of Family Controls.
3. **Dev build on a physical iPhone:** `npx expo install expo-dev-client`, then `APP_VARIANT=calmlock npx expo run:ios --device` on an iPhone signed into the team, or an EAS `development` build.
4. **CI (`calmlock-ios.yml`) signs all 4 targets.** `scripts/calmlock-ios-profiles.mjs` checks that every App ID has App Groups and Family Controls. If one is missing, it stops before touching anything and prints which ID needs fixing. It then deletes and recreates one `IOS_APP_STORE` profile per target (`CalmLock App Store`, `CalmLock <Extension> App Store`) with every valid Apple Distribution cert, so the profiles always match the current App ID capabilities. `scripts/calmlock-ios-assign-profiles.mjs` sets manual signing and the matching profile on each Xcode target after prebuild, and `exportOptions.plist` lists all 4. The `CALMLOCK_IOS_DIST_PROVISIONING_PROFILE_BASE64` secret is no longer used. To check the App IDs without creating profiles, run the profiles script with `DRY_RUN=true`.
5. **First signed archive passed** ([run 46673533525](https://github.com/man0l/calmexam/actions/runs/46673533525)). The IPA embeds `CalmLock App Store` plus one profile per extension, all with Family Controls and the App Group, and `MinimumOSVersion` is 16.4. `expo-app-blocker` rewrites the Podfile fallback and every `IPHONEOS_DEPLOYMENT_TARGET` to 16.0, below Expo SDK 56's 16.4, so `pod install` failed until `app.config.ts` set `ios.deploymentTarget: '16.4'` for CalmLock. The extensions stay at 16.0, which is fine because they only link Apple frameworks. Now that the workflow is on `main`, start it with **Run workflow** in GitHub Actions, or push a `calmlock-ios-v<version>` tag (e.g. `calmlock-ios-v1.0.0`), which builds that commit and uploads to TestFlight. The tag is there because the CI token can't dispatch workflows.
6. **App Store Connect app record:** created by hand on 2026-12-01 (the API can't create apps): app id `6841590274`, name `CalmLock: SAT Math App Blocker`, SKU `calmlock`, en-US. The subtitle and keyword field are not filled in yet; they go on the version page before review.
7. **Store name and ASO (proposal, 2026-12-01):** the store name is the strongest ranking field, so it carries keywords: **`CalmLock: SAT Math App Blocker`** (30/30). Subtitle: `Screen Time Control & SAT Prep` (30/30). Keyword field: `study,focus,detox,limit,block,lock,phone,addiction,psat,test,practice,college,score,habit,quiz` (94/100, no words repeated from the name or subtitle, no other apps' names). The home-screen name stays `CalmLock` (`app.config.ts`). Bundle ID and SKU are permanent; the name, subtitle and keywords can be edited until the first release and then with each new version. Two live US apps already use the name: "Calm Lock: Mindful App Blocker" (id 6759690166, breathe-to-unlock) and "Calm Lock: Screen Time Habit" (id 6761285661), both with 0–1 ratings. "StudyIn: SAT/ACT App Blocker" (id 6770413505, 1 rating) is the only other SAT-specific blocker found. The real competitor is "ScrollToll: Exam App Blocker" (id 6757320347, North Star Labs, 1,021 ratings at 4.8, live since Feb 2026): one question before Instagram opens, spaced repetition, not tied to one exam. Brand check: generic names in this niche are already taken (ScrollPass, MathLock, Math Lock, MathGate, DrillLock, CalcGate, Quizlock, Earn Your Scroll, ScrollTax, Unscroll, Prove It, Scrollworthy), so a rename would only help with a coined word. Recommendation: keep CalmLock, which matches CalmExam, and stand out with "SAT Math" in the store name.
8. **First TestFlight build:** 1.0.0 (5), [run 46726231051](https://github.com/man0l/calmexam/actions/runs/46726231051), uploaded 2026-12-01 19:46 UTC, processing `VALID`, internal state `READY_FOR_BETA_TESTING`, `usesNonExemptEncryption: false`. Build 4 never started: GitHub cancelled it after 15 minutes without a macOS arm64 runner. The internal group `CalmLock Internal` (all builds) was created through the API with the account holder as tester. External testing would still need Beta App Review.
9. **Paywall wiring (2026-12-01).** Build 5 could not sell: CalmLock had no in-app purchases in App Store Connect, and `CALMLOCK_REVENUECAT_IOS_KEY` was never set, so the build shipped without a RevenueCat key. Locking needed the trial or Pro at the time (see decision 7 for the free tier), so testers could not lock anything. Fixed through the APIs:
   - App Store Connect: subscription group `CalmLock Pro` (id `22651265`) with `calmlock_pro_annual` (id `6841667692`, $59.99/yr, level 1) and `calmlock_pro_monthly` (id `6841669266`, $9.99/mo, level 2). Each has Apple-equalized prices in all 175 territories, a 7-day free trial in every territory, availability in new territories, and the CalmLock paywall as its review screenshot (1284×2778). Both are `READY_TO_SUBMIT`. They go to review with the first app version.
   - RevenueCat (same project as CalmExam, `projd00e2759`): a CalmLock App Store app for `com.balkanbit.calmlock`, both products attached to the `pro` entitlement and to the `$rc_annual` / `$rc_monthly` packages of the current `default` offering. `scripts/revenuecat-setup.mjs` takes `APP_VARIANT=calmlock`; the RevenueCat setup workflow runs it for CalmLock when a `revenuecat-calmlock-<anything>` tag is pushed, because the CI token can't dispatch workflows.
   - `calmlock-ios.yml` falls back to the public SDK key `appl_jbZMzFmqmNtECYrwiqsCtHCHWza` when the secret is missing. Public SDK keys are meant to ship inside the app.
   - Still manual: RevenueCat needs the App Store **In-App Purchase key** (.p8) on the CalmLock app (Project settings → Apps → CalmLock) to validate StoreKit 2 purchases. The key that CalmExam uses works for every app on the team.
10. **Opal-style picking on TestFlight:** 1.0.0 (10), commit `7d65b52`, [run 46834217696](https://github.com/man0l/calmexam/actions/runs/46834217696), uploaded 2026-12-02 07:56 UTC, processing `VALID`, internal state `IN_BETA_TESTING`. This was the first macOS compile of `modules/locked-apps/` (the native icon view), and it archived and signed without changes. 1.0.0 (9) has the paywall fixes and the free tier, but still uses the two-step picking.
11. **Board device test of build 10 (2026-12-02):** onboarding, locking and unlocking work. The In-App Purchase key is uploaded: RevenueCat reports `subscription_key_configured: true` ([run 46849698637](https://github.com/man0l/calmexam/actions/runs/46849698637)). After cancelling the sandbox subscription and reinstalling, no paywall showed. That is expected while the subscription still gives access: cancelling only turns off auto-renew, Apple keeps Pro until the current period ends, and `App.tsx` skips the end-of-onboarding paywall when `subscribed` is true. Uninstalling wipes AsyncStorage, so on the new install `subscribed` can only have come from RevenueCat, which means it picked up the existing transaction. Not verified per customer: the CI RevenueCat key lacks `customer_information:customers:read`. `scripts/revenuecat-diagnose.mjs` prints each subscription's renewal status, access and period end once the key has that permission.
12. **Real app logos (board request, 2026-12-02).** `AppTile` draws the brand marks from Simple Icons (CC0 path data, `ui/appLogos.ts`) on the brand colours in `theme/night.ts`: Instagram on its radial gradient, TikTok with its cyan and red offsets, Snapchat's white ghost with a black outline, WhatsApp, Facebook, YouTube, X, Reddit and Netflix. WhatsApp joins the web/Android grid in place of "Games", and the welcome screen shows Instagram, TikTok, Snapchat, WhatsApp and Facebook. On iOS, Home still shows Apple's real icons of the picked apps. Brand marks used only to name the apps a user can lock are common in this category (Opal, one sec), but App Review can still ask about them under guideline 5.2.1.
13. **Logos on TestFlight and signed off:** 1.0.0 (11), commit `33aee53`, [run 46849698708](https://github.com/man0l/calmexam/actions/runs/46849698708), uploaded 2026-12-02 09:39 UTC, processing `VALID`, internal state `IN_BETA_TESTING`. The board checked it on the iPhone on 2026-12-02 and replied "looks good". With the build 10 test (onboarding, lock, unlock, re-block), this closes the spike: block, notify, solve and timed re-block work on a physical iPhone with the Distribution entitlement.

14. **Merged into `main` (board request, 2026-12-02).** `main` had moved on with the evening reminder, AppsFlyer attribution and store trial lengths. Merging it into this branch (commit `0a24a70`) kept CalmLock as tested on build 11:
    - CalmLock does not start AppsFlyer. `attribution.ts` uses CalmExam's App Store id, so CalmLock installs would count as CalmExam. `app.config.ts` drops `react-native-appsflyer` and `expo-tracking-transparency` from CalmLock's plugins and sets a no-tracking privacy manifest (purchase history for app functionality only). The AppsFlyer pod is still autolinked into the CalmLock binary but never initialised, and its own privacy manifest declares tracking domains. Before review, either exclude it from CalmLock's iOS autolinking or give CalmLock its own AppsFlyer app and an App Tracking Transparency prompt.
    - The evening reminder row is hidden in CalmLock's Settings: its tap handler lives on CalmExam's Today screen, which CalmLock doesn't use.
    - `TRIAL_DAYS` became `DEFAULT_TRIAL_DAYS`. CalmLock's paywall sources are `onboarding`, `lock_apps`, `lock_home` and `lock_rules`, stored on the RevenueCat customer as `paywall_source`.
    - CalmExam's resolved Expo config matches `main`'s except for `extra.variant: 'calmexam'`.
    - `calmlock-ios.yml` and `revenuecat-setup.yml` no longer run on branch pushes. They run from **Run workflow** or a `calmlock-ios-v*` / `revenuecat-calmlock-*` tag.

15. **No tracking code in the CalmLock binary (SLA-1825, 2026-12-02).** `withoutTrackingOnIos` in `app.config.ts` edits CalmLock's Podfile so `react-native-appsflyer` (a React Native module) and `expo-tracking-transparency` (an Expo module) are no longer autolinked: `use_expo_modules!({ exclude: [...] })` plus `--exclude` on the `react-native-config` command. Prebuild fails if the Podfile template changes and either edit doesn't apply. On Linux, the resolved modules for iOS no longer list either package, and CalmExam's introspected config is unchanged. JS is safe: `attribution.ts` only `require`s them inside functions that CalmLock never calls (`startAttribution` and `askTracking` run only in CalmExam's flow). Android is unaffected, since CalmLock Android isn't released.
16. **App Store version 1.0.0 (SLA-1825, 2026-12-02), set through the API.** ASC version `36f64fe8-8b6d-4ad8-9ef8-e21683c6798d`, renamed from `1.0` to `1.0.0` to match the binary.
    - Text: `store/calmlock/metadata.json` (name, subtitle and keywords from decision 7, plus description and promotional text). Support and marketing URL `https://calmexam.com/calmlock`, privacy policy `https://calmexam.com/privacy`. Apple's standard EULA, with the Terms of Use (`https://calmexam.com/terms`) linked in the description, as for CalmExam. The English privacy and terms pages gained a `#calmlock` section (PR #24), and the CalmLock paywall already links to both.
    - Category: Education (primary) and Productivity (secondary). Education keeps CalmLock next to SAT prep rather than among the big blockers (Opal, one sec) in Productivity. Age rating 4+ (all answers "none", no parental controls: it is a self-control tool). Content rights: does not use third-party content. Copyright `2026 BalkanBit Apps`. Release after approval.
    - Price Free. Available in 174 territories plus new ones; China mainland is off, as for CalmExam (no ICP filing).
    - Screenshots: 6 at 1320×2868 (`APP_IPHONE_67`, the 6.9-inch set; iPhone only, `supportsTablet: false`) in `store/calmlock/screenshots/en-US`, captured from the web demo states and captioned by `scripts/calmlock-store-screens.mjs` in the `CalmLock store screenshots` workflow (push a `calmlock-screens-<n>` tag).
    - App Review notes: `store/calmlock/review-notes.txt` (test path, real device needed, 5.2.1 note on brand marks). Contact details are the same as CalmExam's.
    - App Privacy labels have no public API and have to be published in App Store Connect: Purchases → Purchase History, App Functionality, linked to the user, not used for tracking. Nothing else is collected.

16. **Automated 2.5.1 refusal of 1.0.0 (13) (SLA-1836, 2026-12-03).** Submitted 2026-12-03 09:20 UTC (review submission `07aa7f60…`) with both subscriptions. Apple's automated scan replied: "the app uses one or more Screen Time APIs but the app has not been submitted with the Family Controls entitlement". No reviewer read it, and the subscriptions stay "Ready for Review". Checked on 2026-12-04:
    - The IPA from [run 46888749383](https://github.com/man0l/calmexam/actions/runs/46888749383) (tag `calmlock-ios-v1.0.0`, commit `beff852`): the app and all 3 extensions are signed with `com.apple.developer.family-controls = true` and `group.com.balkanbit.calmlock`, `get-task-allow = false`, each with its own App Store profile carrying the same entitlements. Only those 4 binaries link FamilyControls, ManagedSettings(UI) or DeviceActivity.
    - The App Store Connect API lists `FAMILY_CONTROLS` and `FAMILY_CONTROLS_DISTRIBUTION` on all 4 App IDs. The account-level grant (request `4S6UABWYNJ`, 2026-12-01) came before the build was uploaded (2026-12-02 13:37 UTC).
    - Nothing in the binary needs fixing. Apple's developer forums ([thread 838802](https://developer.apple.com/forums/thread/838802), [thread 858509](https://developer.apple.com/forums/thread/858509)) report the same false positive since July 2026 on correctly entitled apps with the same 3 extensions, and no Apple answer so far. Another team ([eshan06/bali#550](https://github.com/eshan06/bali/pull/550)) resubmitted the same build with a reply naming the entitlement on every bundle ID.
    - Done: the App Review notes have a "Screen Time / Family Controls entitlement" section listing the grant and the 4 signed bundle IDs. `calmlock-ios.yml` now fails any build whose app or Screen Time extensions are signed without Family Controls and the App Group, so this can't be a real cause in a later build.
    - Next: reply in App Review (Resolution Center, which the API can't reach) and resubmit the same build. If the scan refuses it again, ask App Review for a human review through Contact Us → App Review, and then appeal to the App Review Board.

## On-device test plan

| # | Step | Expected |
|---|---|---|
| 1 | Fresh install, finish onboarding to "Connect to Screen Time", tap Continue | System Screen Time sheet, then the notification prompt. Lands on "Which apps pull you in?" |
| 2 | On "Which apps pull you in?", tick Instagram in Apple's list (inside our screen), tap "Lock 1 app" | Lands on the rules step. On the free plan, ticking a second app or a category disables the button and shows "See Pro". Home then shows Instagram's real icon and name |
| 3 | Open Instagram | Night shield: "Locked for now", "Answer one SAT Math question to open Instagram." |
| 4 | Tap "Earn time" | "Your question is ready" notification. Tapping it opens CalmLock on the Unlock screen |
| 5 | Answer correctly | Instagram opens without a shield. Home shows the countdown |
| 6 | Use Instagram past the minutes | Shield comes back within about 30 s (native) |
| 7 | Unlock, leave Instagram closed and wait past the minutes, then open CalmLock | Foreground fallback re-blocks. Instagram shows the shield |
| 8 | Emergency unlock | 5 minutes, same re-block |
| 9 | Deny notifications, repeat 3–4 | "Earn time" does nothing visible. Opening CalmLock by hand still works |
| 10 | Start the trial on the paywall | `getAllScheduledNotificationsAsync` shows `calmlock.trial-reminder` at 18:00 on day 5 |
| 11 | Reboot the phone with apps locked | Shields still apply (ManagedSettings persists) |
| 12 | CalmExam build on the same phone | No Screen Time or notification prompts. Behaves exactly as before |

## Checks run (Linux, no device)

- `npx tsc --noEmit`, `npx expo lint`, `npm run verify:engine` (35 templates × 3000 seeds, 0 failures): pass.
- `npx expo export --platform web` for CalmExam and `APP_VARIANT=calmlock`: pass. On web `blocker.ts`/`notify.web.ts` are no-ops, so demo screens and `?demo=` ids render as before.
- `expo config --type introspect` for both variants: entitlements and Android manifest as described above.
- Not run: the Playwright screenshot pass. Headless Chromium can't start in this runner (missing system libraries).
