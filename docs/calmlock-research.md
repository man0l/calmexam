# CalmLock: competitor onboarding research (Dec 2026)

Source: App Store Tracker (captured screens and Sensor Tower-bucket estimates, US storefront, Oct 2026 data month).

## Market

| App | Model | Revenue / mo | Downloads / mo | Rating |
|---|---|---|---|---|
| Opal | blocker, sessions, gem "focus score" | ~$600K | ~200K | 4.72 (92K) |
| BePresent | blocker + streaks, leaderboards, rewards | ~$500K | ~200K | 4.84 (72K) |
| SocialLite | blocks Reels/Shorts inside apps | ~$200K | ~300K | 4.69 (19K) |
| Brainrot | blocker with a decaying brain avatar | ~$100K | ~100K | 4.54 (23K) |
| Refocus | blocker with "strict mode" unlock challenges | ~$40K | ~10K | 4.75 (12K) |
| Memo (puzzle to unlock), Unglue (earn time with habits) | unlock-by-task | < $5K | < 5K | new |

The unlock-by-task apps (Memo, Unglue, the math lockers) are still tiny. The money is in apps that sell a *goal and an identity*: "get years back" (Opal, BePresent), "same apps, no algorithm" (SocialLite). CalmLock's goal is a score: every unlock is a real SAT question.

## Onboarding patterns (captured flows)

| Step | Opal | BePresent | SocialLite | Brick | CalmLock choice |
|---|---|---|---|---|---|
| Hook | poetic splash, glowing gem | social proof + "Welcome" | phone mock "Same apps. No algorithm." | product photo | **shield preview** "Instagram is locked → earn 10 minutes" + "Every unlock is one real SAT question" |
| Who | job/age quiz | age, gender, goal | "Just for me / family / I am a child" | first mode purpose | **Me / My teen** (parent segment) |
| Usage | "screen time per day? best guess" | same, 8 ranges | "tried anything to cut back?" | none | **hours per day, best guess** (5 options) |
| Projection | "22 years on your phone" → "get 6 years back" | "16 years" → "14 years back" | red "38% of waking hours gone" | none | **calm, positive only**: "35 h a week → 180 SAT questions a month, 4 full SAT Math sections". No guilt numbers, no red. |
| How it works | n/a | "Open Instagram?" card mock | app icon cluster | how-it-works diagram | **3 steps** |
| Activation | none | none | none | none | **try one real unlock question now** (no competitor lets you feel the core loop before the permission ask) |
| Permission | custom "Allow" pre-prompt, then system sheet | "Connect to Screen Time", privacy line, Continue | n/a | "Choose apps to block" | **"Connect CalmLock to Screen Time"**, 3 privacy bullets, neutral **Continue** (our rule: never "Allow") |
| Pick apps | system picker | system picker | social icons | "Choose apps" | chips for intent, then Apple's picker on iPhone |
| Rule | n/a | n/a | content toggles | first mode name | **questions per unlock (1–3) + minutes (5/10/15, Pro)** |
| Account | Apple / phone / email | Apple / email | Apple / Google, "save progress" | email + code | **none** (nothing to sync yet; less friction) |
| Paywall | after quiz | after quiz | $9.99/mo, $29.99/yr, testimonial | Brick hardware upsell | **pending pricing decision** |

What we deliberately skipped: account creation, age/gender questions, fear projections ("years of your life"), ATT before value.

## Screens built (web demo ids, CalmLock build)

Onboarding: `lock-welcome`, `lock-who`, `lock-hours`, `lock-goal`, `lock-mirror`, `lock-how`, `lock-try`, `lock-permission`, `lock-apps`, `lock-rules`.
App: `today` (Lock Home), `unlock`, `unlock-wrong`, `unlock-result`, `emergency`.

Build and capture: `APP_VARIANT=calmlock npx expo export --platform web --clear`, then `SCREENS=lock-welcome,... node scripts/screenshots.mjs`.

## Paywalls (App Store Tracker, Dec 2026)

Most of the money in this category comes from hard paywalls. Sources: captured paywall screens, App Store listings ("all features require a subscription") and reviews from the last 30 days.

| App | Revenue/mo | Paywall | Plans seen | Evidence |
|---|---|---|---|---|
| Opal | ~$600K | **Soft (freemium).** Core blocking is free. Pro unlocks hard mode, custom schedules and resistance levels. Onboarding pushes a trial. | about $20/mo in reviews, annual-first | Listing: "the fun, free Screen Time app". Reviews: "Free with a paid version", "not all necessities are behind the paywall". One review says a reinstall forced a trial. Paywall screen not captured. |
| BePresent | ~$500K | **Hard, trial-gated.** You must start a 7-day trial to get past onboarding. It used to be free. | $59.99/yr, $3.99 to $7/mo offers | Review, Nov 28: "now it literally forces me to pay for a 7 day free trial in order to proceed". Several reviews complain about being billed $60 for a year when they expected monthly. |
| SocialLite | ~$200K | **Hard.** The paywall has no close button. | $9.99/mo, $29.99/yr ("SAVE 75%", yearly preselected), no trial shown | Captured paywall. Listing: "All of the above features mentioned require a subscription". Reviews: "obviously not a free app", "uninstalled as soon as it asked for money". |
| Brainrot | ~$100K | **Hard, with a trial.** A 3-day trial uses a "Continue for free" button and a "we'll remind you before it ends" screen. Closing the paywall shows an exit offer. | $39.99/yr or $8.99/mo; exit offer $24.99/yr ("50% off forever") | Captured trial, paywall and exit-offer screens. Listing: "All features described above require a subscription". |
| Unrot (earn-your-scroll) | ~$40K | **Hard.** | $69.99/yr or $9.99/week | Captured paywall. Listing: "An active Unrot subscription is required". |
| ScreenZen | n/a | **Free.** Optional tip of $5, $10 or $20 for "lifetime" support. | tips only | Captured tip screen. |
| Brick | n/a | **Free app.** It sells a $59 hardware device instead. | hardware | Captured "Shop now / Continue without a Brick" screen. |

What this means for CalmLock:
- Three of the four apps above $100K/mo require you to pay or start a trial before you can use them. Opal is the only one that is freemium.
- BePresent switched from free to a forced trial recently, which suggests forcing a trial paid off for them.
- The 1-star reviews are about surprise annual charges and prices that aren't shown, not about the paywall existing. A trial reminder screen (Brainrot's "we'll remind you" pattern) and clear prices address both.
- Our audience is teens, and parents often pay. A price shown up front plus a reminder before the trial ends fits that audience and our calm tone.

## Visual design pass (Dec 1, 2026)

The board rejected the first screens as useful but not the best. Second pass, from App Store Tracker's captured screens of Opal, one sec, Basalt, Brainrot, Rewired, RepScroll, Reset, Clarymind, Scrollr and the trial paywalls of Punchlines, Reset75 and Pro Cal.

What the top lock apps share visually:

| Pattern | Seen in | CalmLock version |
|---|---|---|
| Dark, immersive screens | Opal, one sec, Rewired, RepScroll, Reset | Night lagoon palette (`src/theme/night.ts`), CalmLock only |
| One living hero object | Opal's gem, Brainrot's brain, RepScroll's gorilla ring | A glowing river stone that brightens with each question today |
| One giant number per screen | Brainrot "18 years", Rewired "8 years" | "180 SAT Math questions a month" (positive, no fear number) |
| With / without chart | Clarymind, FeedLite, Reset | Practice curve: with CalmLock vs scrolling alone |
| Permission mock with a pointer | Opal, Cleanpath | iOS sheet mock, arrow to the system "Continue" |
| App tiles, not text chips | Opal, one sec | Colored app tiles with a lock badge |
| Trial timeline paywall, yearly preselected | Punchlines, Reset75, Pro Cal, Gleam | Today / day 5 / day 7, "No payment due now", visible close |

Kept from our rules: teal/mint interactive, amber once (SAVE badge), soft rust for wrong answers, no confetti, pace ring never counts down in red, neutral Continue on pre-permission.
