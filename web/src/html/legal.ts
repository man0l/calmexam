import { EXAMS } from '../../../src/engine';
import { hubCopy } from '../content';
import { localized, t } from '../i18n';
import { CALMLOCK_APP_STORE_ID, CONTACT, hubPath, lp } from '../site';
import { page } from './layout';
import { esc } from './util';

interface LegalDoc {
  title: string;
  description: string;
  h1: string;
  html: string;
}

function legal(path: string, en: LegalDoc): string {
  const c = localized(`legal:${path.slice(1)}`, en);
  return page({
    path,
    key: `legal:${path.slice(1)}`,
    title: c.title,
    description: c.description,
    body: `<section><div class="wrap narrow prose"><h1>${esc(c.h1)}</h1><p class="faint">${esc(t('legal.updated', { date: t('legal.date') }))}</p>${c.html}</div></section>`,
  });
}

export function privacyPage(): string {
  return legal('/privacy', {
    title: 'Privacy Policy | CalmExam',
    description: 'How CalmExam handles your data in the app and on calmexam.com: no account, no ads, no selling, subscriptions handled by the app stores and RevenueCat, install attribution by AppsFlyer, AI explanations processed on Cloudflare Workers AI.',
    h1: 'Privacy policy',
    html: `<p>This policy covers the CalmExam app for iOS and Android, the CalmLock app for iPhone (see <a href="#calmlock">CalmLock</a>), calmexam.com and its API. We keep it short and honest, and we collect as little as we can.</p>
<h2>The CalmExam app</h2>
<p>The app works without an account. Your exam choice, exam date, study plan, practice history and answers are stored only on your device. They are not sent to us, and deleting the app deletes them.</p>
<p>The app shows no ads, and we never sell your data. To learn which of our own ads, links or app store listings brought you to the app, we use install attribution, described below.</p>
<h2>Install attribution (AppsFlyer)</h2>
<p>We use AppsFlyer, a mobile measurement service, to find out whether you installed CalmExam after seeing one of our ads (for example on Google, Meta, TikTok or Apple Search Ads) or found it on your own. This helps us stop paying for ads that don't reach students.</p>
<p>When you open the app, AppsFlyer receives device and app information: a random AppsFlyer install id, the app vendor identifier (IDFV) on iPhone, the device model, operating system and app version, language, your IP address (used to estimate your country, not your precise location) and when the app was installed and opened. RevenueCat also tells AppsFlyer about subscription events (trial started, purchase, renewal, refund, with price and currency) so we can see which ads lead to subscriptions. AppsFlyer matches this with the ad networks we run campaigns on and reports the result to us, for example "this install came from a Meta ad". RevenueCat stores that result with your anonymous subscription record.</p>
<p><strong>iPhone and iPad:</strong> the app asks for permission to track through Apple's App Tracking Transparency prompt. Only if you allow it does AppsFlyer receive your device's advertising identifier (IDFA) and match you to ads in other companies' apps. If you choose "Ask App Not to Track", the IDFA is not shared, and attribution relies only on Apple's privacy-preserving SKAdNetwork and Apple Search Ads reports, which do not identify you. You can change this any time in Settings &gt; Privacy &amp; Security &gt; Tracking.</p>
<p><strong>Android:</strong> AppsFlyer receives the Google Play install referrer and your device's advertising ID. You can delete or reset your advertising ID in Settings &gt; Privacy &gt; Ads (or Settings &gt; Google &gt; Ads), which stops it from being shared.</p>
<p>AppsFlyer processes this data on our behalf under its own <a href="https://www.appsflyer.com/legal/privacy-policy/">privacy policy</a>. We do not use it to build advertising profiles or to show you ads, and we do not link it to your name or email.</p>
<h2>Subscriptions</h2>
<p>CalmExam Pro is sold through Apple's App Store and Google Play, which handle payment. We never see your card or payment details. We use RevenueCat to check whether you have an active subscription. To do this RevenueCat receives a random, anonymous app user id, your purchase and subscription history, and basic device and app information such as the platform, app version and store country. RevenueCat processes this on our behalf under its own <a href="https://www.revenuecat.com/privacy">privacy policy</a>; we do not link it to your name or email.</p>
<h2>Android waitlist</h2>
<p>Before the Android app launched we ran an email waitlist, which is now closed. If you joined it we stored your email address, the exam and phone platform you chose, the page you signed up from, an approximate country (derived by Cloudflare from your connection, not your exact location) and the time you signed up. This is stored in a Cloudflare D1 database.</p>
<p>We used it only to tell you when the Android app launched and to understand which exams and platforms to support first. We do not sell, rent or share your email with anyone, and we do not add you to marketing lists.</p>
<h2>"Explain my mistake"</h2>
<p>When you ask for an explanation, the app or your browser sends the problem's id, the answer you chose and (on the website, if you typed one) a short question to our server. The server rebuilds the verified problem and sends the problem, your chosen answer and the verified steps to an AI model running on Cloudflare Workers AI to write the explanation. We do not store these requests or attach them to your identity.</p>
<h2>Practice and analytics</h2>
<p>Practice sets work without an account. Your answers are checked in your browser and are not sent to us. The website does not use advertising trackers or third-party analytics cookies. Like any website, our hosting provider (Cloudflare) processes standard request data such as IP addresses to deliver and protect the site. Fonts are loaded from Google Fonts.</p>
<h2>Your choices</h2>
<p>You can ask us to delete your waitlist entry, your subscription records at RevenueCat or your attribution data at AppsFlyer, or to tell you what we hold about you, at any time by emailing <a href="mailto:${CONTACT}">${CONTACT}</a>. To cancel a subscription, use your App Store or Google Play subscription settings. We will delete waitlist data once it is no longer needed for the launch announcement.</p>
<h2 id="calmlock">CalmLock</h2>
<p>CalmLock is our iPhone app that locks the apps you choose until you answer an SAT Math question. It works without an account and has no ads.</p>
<p><strong>Screen Time:</strong> CalmLock uses Apple's Screen Time (Family Controls) to lock apps. When you pick apps in Apple's picker, iOS gives CalmLock only opaque tokens. CalmLock cannot see which apps or websites you picked, their names, or how you use them, and these tokens never leave your device. The lock itself is applied by iOS.</p>
<p><strong>On your device:</strong> your locked-app selection, unlock rules, unlock history, practice answers and settings are stored on your iPhone. Deleting the app deletes them. The one exception is "Explain my mistake" in the Practice tab, which works as described under "Explain my mistake" above: the problem's id and the answer you chose are sent to our server to write the explanation.</p>
<p><strong>Notifications:</strong> CalmLock uses local notifications (for example "Your question is ready" when you tap the lock screen, and a reminder before a free trial ends). They are scheduled on your device; we do not use push notifications.</p>
<p><strong>No tracking:</strong> CalmLock does not include AppsFlyer, does not ask for App Tracking Transparency permission, does not use your advertising identifier and does not track you across other companies' apps or websites.</p>
<p><strong>Subscriptions:</strong> CalmLock Pro is sold through Apple's App Store and checked with RevenueCat, as described under Subscriptions above. In CalmLock, RevenueCat also receives which subscription screen you were shown and what happened there (viewed, dismissed or purchased, the plan, and an error code if a purchase failed), so we can find and fix problems with buying.</p>
<p><strong>Apple Search Ads:</strong> to learn whether an install came from one of our own Apple Search Ads, CalmLock passes Apple's attribution token to RevenueCat. The token comes from Apple's AdServices, does not use your advertising identifier and does not need tracking permission.</p>
<h2>Children</h2>
<p>CalmExam is meant for students preparing for high-school and A-Level exams and is not directed at children under 13. If you are under 13 (or the minimum age in your country), please ask a parent or guardian before using the app.</p>
<h2>Changes</h2>
<p>If this policy changes, we will update this page and the date above.</p>
<h2>Contact</h2>
<p><a href="mailto:${CONTACT}">${CONTACT}</a></p>`,
  });
}

export function termsPage(): string {
  return legal('/terms', {
    title: 'Terms of Use | CalmExam',
    description: 'The terms for using the CalmExam and CalmLock apps, CalmExam Pro and CalmLock Pro subscriptions and calmexam.com.',
    h1: 'Terms of use',
    html: `<p>By using the CalmExam app, the CalmLock app or calmexam.com you agree to these terms.</p>
<h2>The service</h2>
<p>CalmExam provides free, original math practice problems for SAT Math, AP Calculus AB and A-Level Maths, with answers and steps produced by our problem generator, and optional AI-written explanations of mistakes. You may use the practice for personal study, and teachers may use it with their students. Practice in the app is free and unlimited.</p>
<h2>CalmExam Pro</h2>
<p>CalmExam Pro is an optional auto-renewing subscription, offered yearly or monthly, that unlocks unlimited "Explain my mistake" and the full study plan. Prices are shown in the app before you buy. New subscribers may get a free trial; if you don't cancel at least 24 hours before the trial ends, the subscription starts and you are charged.</p>
<p>Payment is taken by Apple's App Store or Google Play. The subscription renews automatically at the same price for the same period unless you cancel at least 24 hours before the end of the current period. You can cancel or manage it at any time in your App Store or Google Play subscription settings; you keep Pro until the end of the period you paid for. Refunds are handled by Apple or Google under their policies.</p>
<h2 id="calmlock">CalmLock and CalmLock Pro</h2>
<p>These terms also apply to CalmLock, our iPhone app that locks the apps you choose until you answer an SAT Math question. CalmLock is free for one locked app with 10-minute unlocks. CalmLock Pro is an optional auto-renewing subscription, offered yearly or monthly, that lets you lock any number of apps and categories and choose other unlock lengths. Prices are shown in the app before you buy. New subscribers may get a 7-day free trial; if you don't cancel at least 24 hours before the trial ends, the subscription starts and you are charged.</p>
<p>Payment is taken by Apple's App Store. The subscription renews automatically at the same price for the same period unless you cancel at least 24 hours before the end of the current period, and your account is charged for renewal within 24 hours before the period ends. You can cancel or manage it at any time in your App Store subscription settings; you keep Pro until the end of the period you paid for. Refunds are handled by Apple under its policies.</p>
<p>CalmLock relies on Apple's Screen Time to lock apps. It is a self-control tool, not a parental control or security product, and you can always turn it off in Settings. We cannot guarantee that iOS will apply a lock in every situation.</p>
<h2>Accuracy</h2>
<p>We build every answer and solution with a generator designed to keep the answer consistent with the question, and we work hard to keep it correct. AI explanations are generated text and can occasionally be imperfect; the verified answer and steps shown with each problem take priority. If you think something is wrong, tell us at <a href="mailto:${CONTACT}">${CONTACT}</a> and we will fix it.</p>
<h2>No affiliation or guarantee</h2>
<p>CalmExam is independent and not affiliated with the College Board or any UK exam board. Practice can help, but we cannot guarantee any particular exam score or grade.</p>
<h2>Acceptable use</h2>
<p>Please don't attempt to overload, scrape at scale or misuse the app, site or API, or use the explanation feature to generate unrelated content. We may limit or block abusive traffic.</p>
<h2>Content</h2>
<p>The app and site design, text and problem generator are owned by CalmExam. The service is provided "as is" without warranties, to the extent permitted by law.</p>
<h2>Contact</h2>
<p><a href="mailto:${CONTACT}">${CONTACT}</a></p>`,
  });
}

export function calmlockPage(): string {
  return page({
    path: '/calmlock',
    title: 'CalmLock: SAT Math App Blocker | Help and support',
    description: 'CalmLock locks the apps that pull you in until you answer one SAT Math question. How it works, CalmLock Pro, privacy and support.',
    key: 'calmlock',
    appStoreId: CALMLOCK_APP_STORE_ID,
    body: `<section><div class="wrap narrow prose"><h1>CalmLock: SAT Math App Blocker</h1>
<p class="lead">CalmLock locks the apps that pull you in. To open one, answer a single SAT Math question and get a few minutes. When they run out, the app locks again on its own.</p>
<h2>How it works</h2>
<ol><li>Connect CalmLock to Screen Time and allow notifications.</li><li>Pick the apps to lock in Apple's app list.</li><li>Open a locked app and tap "Earn time" on the CalmLock screen.</li><li>Tap the "Your question is ready" notification and answer the question.</li><li>The app unlocks for your chosen minutes, then locks again.</li></ol>
<p>CalmLock needs iOS 16.4 or later. Screen Time locking only works on an iPhone, not on the web.</p>
<h2>Free and Pro</h2>
<p>CalmLock is free for one locked app with 10-minute unlocks. CalmLock Pro, an auto-renewing yearly or monthly subscription with a 7-day free trial for new subscribers, locks any number of apps and categories and adds 5 and 15 minute unlocks. Manage or cancel it in your App Store subscription settings.</p>
<h2>Help</h2>
<p><strong>"Earn time" does nothing:</strong> CalmLock opens through a notification. Turn on notifications for CalmLock in Settings &gt; Notifications, or open CalmLock yourself.</p>
<p><strong>Stop locking:</strong> change your apps in CalmLock, or turn off Screen Time access for CalmLock in Settings &gt; Screen Time.</p>
<p>Anything else: <a href="mailto:${CONTACT}">${CONTACT}</a>. We usually reply within two working days.</p>
<p><a href="${lp('/privacy')}#calmlock">Privacy policy</a> · <a href="${lp('/terms')}#calmlock">Terms of use</a></p></div></section>`,
  });
}

export function notFoundPage(): string {
  const links = EXAMS.map((e) => `<li><a href="${lp(hubPath(e.id))}">${esc(hubCopy(e.id).h1)}</a></li>`).join('');
  return page({
    path: '/404',
    title: t('nf.title'),
    description: t('nf.desc'),
    noindex: true,
    body: `<section><div class="wrap narrow"><h1>${esc(t('nf.h1'))}</h1>
<p class="lead">${esc(t('nf.lead'))}</p>
<ul>${links}<li><a href="${lp('/')}">${esc(t('nav.home'))}</a></li></ul></div></section>`,
  });
}
