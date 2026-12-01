import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Icon } from '../../components/Icon';
import { OptionButton } from '../../components/OptionButton';
import { ScreenShell } from '../../components/ScreenShell';
import { Txt } from '../../components/Txt';
import { useWeakTopics } from '../../hooks/useWeakTopics';
import { randomSeed } from '../../services/practice';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock, type Audience } from '../../store/UnlockContext';
import { colors, radii, spacing } from '../../theme';
import { StepLayout } from '../onboarding/StepLayout';
import { AppPicker, RulesEditor, ShieldPreview } from './LockControls';
import { UnlockChallenge } from './UnlockChallenge';

export const LOCK_STEPS = ['welcome', 'who', 'hours', 'mirror', 'how', 'try', 'permission', 'apps', 'rules'] as const;
export type LockStep = (typeof LOCK_STEPS)[number];

const HOURS: { label: string; value: number | null }[] = [
  { label: 'Under 2 hours', value: 1.5 },
  { label: '2 to 4 hours', value: 3 },
  { label: '4 to 6 hours', value: 5 },
  { label: 'More than 6 hours', value: 7 },
  { label: 'Not sure', value: null },
];

const GUESS_HOURS = 4;
const SAT_MATH_QUESTIONS = 44;

const PRIVACY = [
  'Apple keeps the list of apps you pick. CalmLock never sees it',
  'Nothing about your scrolling leaves your phone',
  'You can turn it off any time in Settings',
];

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
  const index = LOCK_STEPS.indexOf(step);
  const progress = index / (LOCK_STEPS.length - 1);
  const go = (s: LockStep) => setStep(s);
  const back = () => go(LOCK_STEPS[Math.max(0, index - 1)]);
  const app = state.blockedApps[0] ?? 'Instagram';
  const teen = state.audience === 'teen';
  const pickAudience = (audience: Audience) => {
    update({ audience });
    go('hours');
  };

  switch (step) {
    case 'welcome':
      return (
        <ScreenShell footer={<Button testID="lock-start" label="Get started" onPress={() => go('who')} />} contentStyle={styles.center}>
          <View style={styles.stack}>
            <ShieldPreview app="Instagram" minutes={10} questions={1} />
            <Txt variant="title" align="center">
              Every unlock is one real SAT question
            </Txt>
            <Txt variant="body" color="inkMuted" align="center">
              Lock the apps that eat your evenings. Open one, answer a Digital SAT Math question, earn 10 calm minutes.
            </Txt>
          </View>
        </ScreenShell>
      );
    case 'who':
      return (
        <StepLayout title="Who is CalmLock for?" progress={progress} onBack={back}>
          <View style={styles.options}>
            <OptionButton
              testID="who-me"
              label="Me"
              caption="I’m studying for the SAT"
              state={state.audience === 'me' ? 'selected' : 'idle'}
              onPress={() => pickAudience('me')}
            />
            <OptionButton
              testID="who-teen"
              label="My teen"
              caption="I’m a parent setting it up on their iPhone"
              state={teen ? 'selected' : 'idle'}
              onPress={() => pickAudience('teen')}
            />
          </View>
        </StepLayout>
      );
    case 'hours':
      return (
        <StepLayout
          title={teen ? 'How long are they on their phone each day?' : 'How long are you on your phone each day?'}
          subtitle="A best guess is fine."
          progress={progress}
          onBack={back}
        >
          <View style={styles.options}>
            {HOURS.map((h) => (
              <OptionButton
                key={h.label}
                label={h.label}
                onPress={() => {
                  update({ dailyHours: h.value });
                  go('mirror');
                }}
              />
            ))}
          </View>
        </StepLayout>
      );
    case 'mirror': {
      const hours = state.dailyHours ?? GUESS_HOURS;
      const perMonth = 6 * 30;
      return (
        <StepLayout title={`That’s about ${Math.round(hours * 7)} hours a week`} progress={progress} onBack={back} onNext={() => go('how')}>
          <Card style={styles.mirror}>
            <Txt variant="body" color="inkMuted">
              Turn just one of those hours a day into unlock questions and that’s about
            </Txt>
            <Txt variant="display" color="primary">
              {String(perMonth)}
            </Txt>
            <Txt variant="bodyStrong">{`SAT Math questions a month, more than ${Math.floor(perMonth / SAT_MATH_QUESTIONS)} full SAT Math sections.`}</Txt>
          </Card>
          <Txt variant="small" color="inkMuted">
            {state.dailyHours === null ? `We used ${GUESS_HOURS} hours a day, a common guess. ` : ''}
            Six 10-minute unlocks a day, one question each.
          </Txt>
        </StepLayout>
      );
    }
    case 'how':
      return (
        <StepLayout title="How it works" progress={progress} onBack={back} onNext={() => go('try')} cta="Try one now">
          <View style={styles.steps}>
            <HowRow n={1} title={`Open ${teen ? 'a locked app' : 'Instagram'}`} text="CalmLock shows a calm screen instead of the feed." />
            <HowRow n={2} title="Answer one SAT question" text="Real Digital SAT Math, about 95 seconds. Miss it and you see the steps, then a fresh one." />
            <HowRow n={3} title="Get 10 minutes" text="Answer on pace for a bonus. The app locks again on its own." />
          </View>
        </StepLayout>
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
        <StepLayout
          title="Connect CalmLock to Screen Time"
          subtitle={
            Platform.OS === 'ios'
              ? 'iPhone asks for permission next. It is how CalmLock can lock apps at all.'
              : 'App blocking is available on iPhone. You can still set up your rule and practise here.'
          }
          progress={progress}
          onBack={back}
          onNext={() => go('apps')}
        >
          <View style={styles.permArt}>
            <View style={styles.permIcon}>
              <Icon name="lock" color="onPrimary" size={30} />
            </View>
            <Icon name="chevron" color="inkFaint" />
            <View style={[styles.permIcon, styles.permIconAlt]}>
              <Icon name="progress" color="primary" size={30} />
            </View>
          </View>
          <Card>
            {PRIVACY.map((p) => (
              <View key={p} style={styles.point}>
                <Icon name="check" color="primary" size={18} />
                <Txt variant="body" style={styles.flex}>
                  {p}
                </Txt>
              </View>
            ))}
          </Card>
        </StepLayout>
      );
    case 'apps':
      return (
        <StepLayout
          title={teen ? 'Which apps pull them in?' : 'Which apps pull you in?'}
          subtitle={Platform.OS === 'ios' ? 'Pick them here, then confirm in Apple’s app list.' : 'These are the apps CalmLock will lock.'}
          progress={progress}
          onBack={back}
          onNext={() => go('rules')}
          ctaDisabled={state.blockedApps.length === 0}
        >
          <AppPicker selected={state.blockedApps} onChange={(blockedApps) => update({ blockedApps })} />
        </StepLayout>
      );
    case 'rules':
      return (
        <StepLayout
          title={`Your rule for ${app}`}
          progress={progress}
          onBack={back}
          cta="Start CalmLock"
          onNext={() => {
            updateProfile({ exam: 'sat', onboarded: true });
            onComplete();
          }}
        >
          <RulesEditor
            questions={state.questionsPerUnlock}
            minutes={state.unlockMinutes}
            pro={subscribed}
            onQuestions={(questionsPerUnlock) => update({ questionsPerUnlock })}
            onMinutes={(unlockMinutes) => update({ unlockMinutes })}
            onLocked={openPaywall}
          />
        </StepLayout>
      );
  }
}

function HowRow({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <View style={styles.how}>
      <View style={styles.howNum}>
        <Txt variant="label" color="primary">
          {String(n)}
        </Txt>
      </View>
      <View style={styles.flex}>
        <Txt variant="h3">{title}</Txt>
        <Txt variant="body" color="inkMuted">
          {text}
        </Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flexGrow: 1, justifyContent: 'center' },
  stack: { gap: spacing.lg },
  options: { gap: spacing.sm },
  mirror: { gap: spacing.sm, marginBottom: spacing.lg },
  steps: { gap: spacing.xl },
  how: { flexDirection: 'row', gap: spacing.lg, alignItems: 'flex-start' },
  howNum: {
    width: 36,
    height: 36,
    borderRadius: radii.chip,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1, gap: spacing.xs },
  permArt: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.lg, marginBottom: spacing.xxl },
  permIcon: {
    width: 72,
    height: 72,
    borderRadius: radii.icon + 6,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  permIconAlt: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  point: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
});
