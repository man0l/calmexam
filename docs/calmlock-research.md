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

Onboarding: `lock-welcome`, `lock-who`, `lock-hours`, `lock-mirror`, `lock-how`, `lock-try`, `lock-permission`, `lock-apps`, `lock-rules`.
App: `today` (Lock Home), `unlock`, `unlock-wrong`, `unlock-result`, `emergency`.

Build and capture: `APP_VARIANT=calmlock npx expo export --platform web --clear`, then `SCREENS=lock-welcome,... node scripts/screenshots.mjs`.
