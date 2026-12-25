import { useNavigation } from '@react-navigation/native';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { Txt } from '../../components/Txt';
import { daysUntil, formatLong, formatShort, todayKey } from '../../services/dates';
import { randomSeed } from '../../services/practice';
import { appIs, unlockMinutesFor } from '../../services/unlock';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { colors, night, nightType, radii, spacing } from '../../theme';
import { AppMark, LockedApps } from './ui/LockedApps';
import { NightButton, NightCard, NightShell } from './ui/Night';
import { LiftedCard, StatPanel } from './ui/Lifted';
import { Stone } from './ui/Stone';

const DAILY_GLOW_TARGET = 10;
const STONE_SIZE = 216;
const LARGE_TILE = 72;
const LARGE_TILE_LIMIT = 3;

function minutesLeft(until: number | null): number {
  return until ? Math.max(1, Math.ceil((until - Date.now()) / 60000)) : 0;
}

export function LockHomeScreen() {
  const navigation = useNavigation();
  const { subscribed, openPaywall } = useSubscription();
  const { state, lockedApps, appName, unlocksToday, questionsToday, minutesToday, isUnlocked, relock, update } = useUnlock();
  const open = state.unlockedApp ?? appName;
  const minutes = unlockMinutesFor(subscribed, state.unlockMinutes);

  return (
    <NightShell edges={['top']} glow="top">
      <View style={styles.head}>
        <Txt variant="captionStrong" style={{ color: night.faint }}>
          {formatLong(todayKey()).toUpperCase()}
        </Txt>
        <Pressable accessibilityRole="button" accessibilityLabel="Unlock rules" onPress={() => navigation.navigate('LockRules')} hitSlop={8} style={styles.round}>
          <Icon name="settings" color="lagoonMuted" size={20} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Stone size={STONE_SIZE} glow={0.25 + Math.min(1, questionsToday / DAILY_GLOW_TARGET) * 0.75} locked={!isUnlocked} />
        <Txt variant="title" align="center" style={[styles.headline, { color: night.white }]}>
          <Txt style={[nightType.big, { color: colors.mint }]}>{String(questionsToday)}</Txt>
          {questionsToday === 1 ? ' SAT question' : ' SAT questions'}
        </Txt>
        <Txt variant="body" align="center" style={{ color: night.muted }}>
          instead of scrolling today
        </Txt>
      </View>

      {isUnlocked ? (
        <NightCard glow style={styles.card}>
          <View style={styles.statusRow}>
            <AppMark app={open} size={44} />
            <View style={styles.flex}>
              <Txt variant="h3" style={{ color: night.white }}>
                {`${appIs(open)} open`}
              </Txt>
              <Txt variant="small" style={{ color: night.muted }}>
                {`${minutesLeft(state.unlockedUntil)} min left, then it locks on its own`}
              </Txt>
            </View>
          </View>
          <NightButton testID="relock" variant="quiet" label="Lock it now" onPress={relock} />
        </NightCard>
      ) : (
        <LiftedCard style={styles.card}>
          <View style={styles.cardHead}>
            <Txt variant="h2" style={{ color: night.white }}>
              {lockedApps === 1 ? '1 app is resting' : `${lockedApps} apps are resting`}
            </Txt>
            <Txt variant="label" style={{ color: colors.mint }} onPress={() => navigation.navigate('LockRules')}>
              Edit
            </Txt>
          </View>
          <LockedApps names={state.blockedApps} size={state.blockedApps.length <= LARGE_TILE_LIMIT ? LARGE_TILE : undefined} />
          <NightButton
            testID="try-unlock"
            label={`Unlock ${appName} · ${minutes} min`}
            onPress={() => navigation.navigate('Unlock', { app: appName, seed: randomSeed() })}
          />
          {!subscribed ? <NightButton testID="home-pro" variant="link" label="Lock more apps with Pro" onPress={() => openPaywall('lock_home')} /> : null}
        </LiftedCard>
      )}

      <StatPanel
        style={styles.stats}
        items={[
          { value: String(unlocksToday), label: unlocksToday === 1 ? 'unlock' : 'unlocks' },
          { value: String(minutesToday), label: 'min earned' },
          { value: String(state.totalQuestions), label: 'all-time', accent: true },
        ]}
      />

      {state.studyPlan === 'offer' ? (
        <NightCard style={styles.card}>
          <View style={styles.statusRow}>
            <Icon name="spark" color="mint" size={20} />
            <Txt variant="h3" style={[styles.flex, { color: night.white }]}>
              Want a study plan too?
            </Txt>
          </View>
          <Txt variant="small" style={{ color: night.muted }}>
            Add your SAT date. You get a short daily session, and your unlock questions come from your weakest topics.
          </Txt>
          <View style={styles.planActions}>
            <NightButton
              testID="plan-accept"
              variant="quiet"
              label="Add my SAT date"
              onPress={() => {
                update({ studyPlan: 'on' });
                navigation.navigate('EditPlan', { field: 'date' });
              }}
            />
            <NightButton testID="plan-dismiss" variant="link" label="Not now" onPress={() => update({ studyPlan: 'dismissed' })} />
          </View>
        </NightCard>
      ) : state.studyPlan === 'on' ? (
        <StudyPlanCard />
      ) : null}

      <NightCard style={styles.rule}>
        <Icon name="spark" color="mint" size={20} />
        <Txt variant="small" style={[styles.flex, { color: night.muted }]}>
          {`${state.questionsPerUnlock === 1 ? 'One question' : `${state.questionsPerUnlock} questions`} = ${minutes} minutes. Answer on SAT pace for up to 5 bonus minutes.`}
        </Txt>
      </NightCard>

      {Platform.OS !== 'ios' ? (
        <Txt variant="caption" align="center" style={[styles.note, { color: night.faint }]}>
          App locking runs on iPhone. Here you can practise the unlock questions.
        </Txt>
      ) : null}
    </NightShell>
  );
}

function StudyPlanCard() {
  const navigation = useNavigation();
  const { profile, plan } = useProfile();
  const { todayCount } = useProgress();
  const days = daysUntil(profile.examDate);
  const left = Math.max(0, plan.problemsPerDay - todayCount);

  return (
    <NightCard style={styles.card}>
      <View style={styles.cardHead}>
        <Txt variant="h3" style={{ color: night.white }}>
          {`SAT in ${days} ${days === 1 ? 'day' : 'days'}`}
        </Txt>
        <Txt variant="label" style={{ color: colors.mint }} onPress={() => navigation.navigate('EditPlan', { field: 'date' })}>
          {formatShort(profile.examDate)}
        </Txt>
      </View>
      <Txt variant="small" style={{ color: night.muted }}>
        {left === 0 ? "Today's plan is done. Unlock questions still count." : `${left} problems left in today's plan, about ${profile.minutesPerDay} min.`}
      </Txt>
      <NightButton
        testID="plan-session"
        variant="quiet"
        label={left === 0 ? 'Practise a bit more' : "Start today's session"}
        onPress={() => navigation.navigate('Session', { kind: 'today', seed: randomSeed() })}
      />
    </NightCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  round: {
    width: 40,
    height: 40,
    borderRadius: radii.chip,
    backgroundColor: night.raised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { alignItems: 'center', marginTop: -spacing.xxl, marginBottom: spacing.xl },
  headline: { marginTop: -spacing.lg, marginBottom: -spacing.sm, lineHeight: nightType.big.lineHeight },
  card: { gap: spacing.lg, marginBottom: spacing.md },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stats: { marginBottom: spacing.md },
  planActions: { gap: spacing.xs },
  rule: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  note: { marginTop: spacing.md },
});
