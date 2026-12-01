import { useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Icon, type IconName } from '../../components/Icon';
import { Txt } from '../../components/Txt';
import { useWeakTopics } from '../../hooks/useWeakTopics';
import { canBlock, pickBlockedApps, requestScreenTime } from '../../services/blocker';
import { requestNotifications } from '../../services/notify';
import { randomSeed } from '../../services/practice';
import { FREE_APP_LIMIT, unlockMinutesFor } from '../../services/unlock';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock, type Audience } from '../../store/UnlockContext';
import { colors, night, nightType, radii, spacing } from '../../theme';
import { AppTile, PermissionMock, PracticeChart, ShieldMock } from './ui/Art';
import { AppGrid, NightRules } from './ui/Controls';
import { NightButton, NightCard, NightHeading, NightOption, NightShell, NightTop } from './ui/Night';
import { UnlockChallenge } from './UnlockChallenge';

export const LOCK_STEPS = ['welcome', 'who', 'hours', 'goal', 'mirror', 'how', 'try', 'permission', 'apps', 'rules'] as const;
export type LockStep = (typeof LOCK_STEPS)[number];

const HOURS: { label: string; value: number | null; bar: number }[] = [
  { label: 'Under 2 hours', value: 1.5, bar: 0.2 },
  { label: '2 to 4 hours', value: 3, bar: 0.45 },
  { label: '4 to 6 hours', value: 5, bar: 0.7 },
  { label: 'More than 6 hours', value: 7, bar: 1 },
  { label: 'Not sure', value: null, bar: 0 },
];

const GOALS: { score: number; label: string }[] = [
  { score: 800, label: 'A perfect score' },
  { score: 750, label: 'Almost perfect' },
  { score: 700, label: 'A top score' },
  { score: 650, label: 'A strong score' },
  { score: 600, label: 'A solid step up' },
];

const GUESS_HOURS = 4;
const MAX_SCORE = 800;
const SAT_MATH_QUESTIONS = 44;
const UNLOCKS_PER_DAY = 6;
const CHART_WIDTH = 320;

const PRIVACY: { icon: IconName; text: string }[] = [
  { icon: 'lock', text: 'Apple keeps your app list. CalmLock never sees it.' },
  { icon: 'check', text: 'Nothing about your scrolling leaves your phone.' },
  { icon: 'settings', text: 'Turn it off any time in Settings.' },
];

const NOTIFY_POINT: { icon: IconName; text: string } = {
  icon: 'spark',
  text: 'A notification takes you from a locked app to your question.',
};

interface Props {
  initialStep?: LockStep;
  seed?: number;
  onComplete: () => void;
}

export function LockOnboarding({ initialStep = 'welcome', seed: fixedSeed, onComplete }: Props) {
  const { update: updateProfile } = useProfile();
  const { recordAnswer } = useProgress();
  const { subscribed, openPaywall } = useSubscription();
  const { state, update } = useUnlock();
  const weak = useWeakTopics();
  const [step, setStep] = useState<LockStep>(initialStep);
  const [seed] = useState(() => fixedSeed ?? randomSeed());
  const [chartWidth, setChartWidth] = useState(CHART_WIDTH);
  const [busy, setBusy] = useState(false);
  const [overLimit, setOverLimit] = useState(false);
  const index = LOCK_STEPS.indexOf(step);
  const progress = index / (LOCK_STEPS.length - 1);
  const go = (s: LockStep) => setStep(s);
  const back = () => go(LOCK_STEPS[Math.max(0, index - 1)]);
  const app = state.blockedApps[0] ?? 'Instagram';
  const teen = state.audience === 'teen';
  const top = <NightTop onBack={back} progress={progress} />;
  const next = (label: string, to: () => void, disabled?: boolean) => (
    <NightButton testID="onboarding-continue" label={label} onPress={to} disabled={disabled || busy} />
  );
  const native = async (work: () => Promise<void>) => {
    setBusy(true);
    try {
      await work();
    } finally {
      setBusy(false);
    }
  };
  const connect = () => {
    if (!canBlock) return go('apps');
    native(async () => {
      await requestScreenTime();
      await requestNotifications();
      go('apps');
    });
  };
  const maxApps = subscribed ? undefined : FREE_APP_LIMIT;
  const confirmApps = () => {
    if (!canBlock) return go('rules');
    native(async () => {
      const picked = await pickBlockedApps(maxApps);
      setOverLimit(picked.kind === 'over');
      if (picked.kind === 'saved' && picked.count > 0) go('rules');
    });
  };
  const privacy = canBlock ? [...PRIVACY, NOTIFY_POINT] : PRIVACY;
  const pickAudience = (audience: Audience) => {
    update({ audience });
    go('hours');
  };

  switch (step) {
    case 'welcome':
      return (
        <NightShell glow="center" footer={<NightButton testID="lock-start" label="Get started" onPress={() => go('who')} />} contentStyle={styles.center}>
          <View style={styles.welcome}>
            <ShieldMock app="Instagram" minutes={10} />
            <View style={styles.welcomeText}>
              <Txt variant="title" align="center" style={{ color: night.white }}>
                Your scrolling becomes SAT points
              </Txt>
              <Txt variant="body" align="center" style={{ color: night.muted }}>
                Instagram and TikTok stay locked until you answer one real Digital SAT Math question.
              </Txt>
            </View>
          </View>
        </NightShell>
      );
    case 'who':
      return (
        <NightShell header={top}>
          <NightHeading title="Who is CalmLock for?" subtitle="We’ll word everything for you." />
          <View style={styles.options}>
            <NightOption
              testID="who-me"
              title="Me"
              caption="I’m studying for the SAT"
              leading={<Badge icon="spark" />}
              selected={state.audience === 'me'}
              onPress={() => pickAudience('me')}
            />
            <NightOption
              testID="who-teen"
              title="My teen"
              caption="I’m a parent setting it up on their iPhone"
              leading={<Badge icon="stones" />}
              selected={teen}
              onPress={() => pickAudience('teen')}
            />
          </View>
        </NightShell>
      );
    case 'hours':
      return (
        <NightShell header={top}>
          <NightHeading
            title={teen ? 'How long are they on their phone a day?' : 'How long are you on your phone a day?'}
            subtitle="A best guess is fine. Screen Time has the real number."
          />
          <View style={styles.options}>
            {HOURS.map((h) => (
              <NightOption
                key={h.label}
                title={h.label}
                leading={<HoursBar fill={h.bar} />}
                selected={state.dailyHours === h.value && state.dailyHours !== null}
                onPress={() => {
                  update({ dailyHours: h.value });
                  go('goal');
                }}
              />
            ))}
          </View>
        </NightShell>
      );
    case 'goal':
      return (
        <NightShell header={top}>
          <NightHeading
            title={teen ? 'What SAT Math score are they aiming for?' : 'What SAT Math score are you aiming for?'}
            subtitle={`SAT Math is scored from 200 to ${MAX_SCORE}. Aim high, you can change it later.`}
          />
          <View style={styles.options}>
            {GOALS.map((g) => (
              <NightOption
                key={g.score}
                testID={`goal-${g.score}`}
                title={String(g.score)}
                caption={g.label}
                leading={<ScoreBar score={g.score} />}
                selected={state.goalScore === g.score}
                onPress={() => {
                  update({ goalScore: g.score });
                  go('mirror');
                }}
              />
            ))}
          </View>
        </NightShell>
      );
    case 'mirror': {
      const hours = state.dailyHours ?? GUESS_HOURS;
      const goal = state.goalScore ?? MAX_SCORE;
      const perMonth = UNLOCKS_PER_DAY * 30;
      return (
        <NightShell header={top} footer={next('Show me how', () => go('how'))}>
          <View style={styles.mirror}>
            <Txt variant="captionStrong" align="center" style={{ color: colors.mint }}>
              {teen ? 'THEIR SAT MATH GOAL' : 'YOUR SAT MATH GOAL'}
            </Txt>
            <Txt align="center" style={[nightType.hero, { color: colors.mint }]}>
              {String(goal)}
            </Txt>
            <Txt variant="h2" align="center" style={{ color: night.white }}>
              {goal === MAX_SCORE ? 'A perfect SAT Math score' : `out of ${MAX_SCORE} on SAT Math`}
            </Txt>
            <Txt variant="body" align="center" style={{ color: night.muted }}>
              {`${Math.round(hours * 7)} hours a week of scrolling becomes ${perMonth} real SAT Math questions a month. That’s ${Math.floor(perMonth / SAT_MATH_QUESTIONS)} full Math sections of practice on the way to ${goal}.`}
            </Txt>
          </View>
          <NightCard style={styles.chartCard}>
            <View onLayout={(e) => setChartWidth(Math.max(200, e.nativeEvent.layout.width))}>
              <PracticeChart width={chartWidth} goal={goal} />
            </View>
          </NightCard>
          <Txt variant="caption" align="center" style={{ color: night.faint }}>
            {state.dailyHours === null
              ? `We used ${GUESS_HOURS} hours a day, a common guess. The score is your goal, not a promise.`
              : 'The score is your goal, not a promise. CalmLock makes sure the practice happens.'}
          </Txt>
        </NightShell>
      );
    }
    case 'how':
      return (
        <NightShell header={top} footer={next('Try one now', () => go('try'))}>
          <NightHeading title="How an unlock works" subtitle="Ten seconds to read, about a minute to solve." />
          <View style={styles.steps}>
            <HowStep n={1} title={`Open ${teen ? 'a locked app' : 'Instagram'}`} text="A calm screen shows instead of the feed.">
              <View style={styles.howArt}>
                <AppTile app="Instagram" size={40} dim />
                <Icon name="lock" color="mint" size={20} />
              </View>
            </HowStep>
            <HowStep n={2} title="Answer one SAT question" text="Real Digital SAT Math at test pace. Miss it and you see the steps.">
              <View style={[styles.howArt, styles.howQuestion]}>
                <Txt variant="label" style={{ color: night.white }}>
                  3x + 5 = 20
                </Txt>
              </View>
            </HowStep>
            <HowStep n={3} title="Get 10 minutes" text="On pace earns a bonus. It locks again on its own." last>
              <View style={[styles.howArt, styles.howMinutes]}>
                <Txt variant="label" style={{ color: colors.lagoonEdge }}>
                  +10 min
                </Txt>
              </View>
            </HowStep>
          </View>
        </NightShell>
      );
    case 'try':
      return (
        <UnlockChallenge
          app="Instagram"
          exam="sat"
          weak={weak}
          count={1}
          baseMinutes={state.unlockMinutes}
          seed={seed}
          emergencyLeft={0}
          preview
          onAnswer={recordAnswer}
          onUnlocked={() => {}}
          onClose={back}
          onDone={() => go('permission')}
        />
      );
    case 'permission':
      return (
        <NightShell header={top} footer={next('Continue', connect)}>
          <NightHeading
            title="Connect to Screen Time"
            subtitle={
              Platform.OS === 'ios'
                ? 'iPhone asks next. Tap Continue so CalmLock can lock apps.'
                : 'App locking runs on iPhone. You can still set up your rule and practise here.'
            }
          />
          <View style={styles.mock}>
            <PermissionMock />
          </View>
          <View style={styles.privacy}>
            {privacy.map((p) => (
              <View key={p.text} style={styles.point}>
                <Icon name={p.icon} color="mint" size={18} />
                <Txt variant="small" style={[styles.flex, { color: night.muted }]}>
                  {p.text}
                </Txt>
              </View>
            ))}
          </View>
        </NightShell>
      );
    case 'apps':
      return (
        <NightShell
          header={top}
          footer={next(
            state.blockedApps.length ? `Lock ${state.blockedApps.length} ${state.blockedApps.length === 1 ? 'app' : 'apps'}` : 'Pick at least one',
            confirmApps,
            state.blockedApps.length === 0,
          )}
        >
          <NightHeading
            title={teen ? 'Which apps pull them in?' : 'Which apps pull you in?'}
            subtitle={appsSubtitle(canBlock, !!maxApps)}
          />
          <AppGrid selected={state.blockedApps} max={maxApps} onChange={(blockedApps) => update({ blockedApps })} />
          {overLimit && !subscribed ? (
            <NightCard style={styles.notice}>
              <Txt variant="small" style={{ color: night.muted }}>
                Free locks one app. Tick a single app in Apple’s list, or start Pro to lock them all.
              </Txt>
              <NightButton testID="apps-pro" variant="link" label="See Pro" onPress={openPaywall} />
            </NightCard>
          ) : null}
        </NightShell>
      );
    case 'rules':
      return (
        <NightShell
          header={top}
          footer={next('Start CalmLock', () => {
            updateProfile({ exam: 'sat', onboarded: true });
            onComplete();
          })}
        >
          <NightHeading title="Your unlock rule" subtitle="You can change it any time." />
          <NightRules
            app={app}
            questions={state.questionsPerUnlock}
            minutes={unlockMinutesFor(subscribed, state.unlockMinutes)}
            pro={subscribed}
            onQuestions={(questionsPerUnlock) => update({ questionsPerUnlock })}
            onMinutes={(unlockMinutes) => update({ unlockMinutes })}
            onLocked={openPaywall}
          />
        </NightShell>
      );
  }
}

function appsSubtitle(native: boolean, free: boolean): string {
  if (free) return native ? 'Free locks one app. Pick it here, then tick it in Apple’s list.' : 'Free locks one app. Pro locks them all.';
  return native ? 'Pick them here, then confirm in Apple’s list.' : 'These are the apps CalmLock will lock.';
}

function Badge({ icon }: { icon: IconName }) {
  return (
    <View style={styles.badge}>
      <Icon name={icon} color="mint" size={22} />
    </View>
  );
}

function HoursBar({ fill }: { fill: number }) {
  return (
    <View style={styles.hoursTrack}>
      {fill > 0 ? <View style={[styles.hoursFill, { height: `${fill * 100}%` }]} /> : <Txt variant="label" style={{ color: night.faint }}>?</Txt>}
    </View>
  );
}

function ScoreBar({ score }: { score: number }) {
  return <HoursBar fill={(score - 200) / (MAX_SCORE - 200)} />;
}

function HowStep({ n, title, text, children, last }: { n: number; title: string; text: string; children: ReactNode; last?: boolean }) {
  return (
    <View style={styles.how}>
      <View style={styles.rail}>
        <View style={styles.num}>
          <Txt variant="label" style={{ color: colors.lagoonEdge }}>
            {String(n)}
          </Txt>
        </View>
        {!last ? <View style={styles.line} /> : null}
      </View>
      <NightCard style={styles.howCard}>
        <View style={styles.flex}>
          <Txt variant="h3" style={{ color: night.white }}>
            {title}
          </Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            {text}
          </Txt>
        </View>
        {children}
      </NightCard>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center' },
  flex: { flex: 1, gap: spacing.xs },
  welcome: { gap: spacing.xxl },
  welcomeText: { gap: spacing.sm, paddingHorizontal: spacing.sm },
  options: { gap: spacing.md },
  badge: {
    width: 44,
    height: 44,
    borderRadius: radii.icon,
    backgroundColor: night.glowSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hoursTrack: {
    width: 14,
    height: 36,
    borderRadius: radii.chip,
    backgroundColor: night.bgDeep,
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
  },
  hoursFill: { width: '100%', backgroundColor: colors.mint, borderRadius: radii.chip },
  mirror: { gap: spacing.sm, alignItems: 'center', marginBottom: spacing.xxl, marginTop: spacing.lg },
  chartCard: { padding: spacing.md, marginBottom: spacing.md },
  steps: { gap: 0 },
  how: { flexDirection: 'row', gap: spacing.md },
  rail: { alignItems: 'center', width: 32 },
  num: {
    width: 32,
    height: 32,
    borderRadius: radii.chip,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  line: { flex: 1, width: 2, backgroundColor: night.lineStrong, marginVertical: spacing.xs },
  howCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md, padding: spacing.lg },
  howArt: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  howQuestion: { backgroundColor: night.bgDeep, borderRadius: radii.input, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  howMinutes: { backgroundColor: colors.mint, borderRadius: radii.chip, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  mock: { marginTop: spacing.sm, marginBottom: spacing.huge + spacing.xl },
  privacy: { gap: spacing.md },
  notice: { gap: spacing.sm, marginTop: spacing.lg },
  point: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
});
