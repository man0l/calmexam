import { useNavigation } from '@react-navigation/native';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { Txt } from '../../components/Txt';
import { daysUntil, formatLong, formatShort, todayKey } from '../../services/dates';
import { randomSeed } from '../../services/practice';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { colors, night, nightType, radii, spacing } from '../../theme';
import { AppTile, LockedTile } from './ui/Art';
import { NightButton, NightCard, NightShell } from './ui/Night';
import { Stone } from './ui/Stone';

const DAILY_GLOW_TARGET = 10;

function minutesLeft(until: number | null): number {
  return until ? Math.max(1, Math.ceil((until - Date.now()) / 60000)) : 0;
}

export function LockHomeScreen() {
  const navigation = useNavigation();
  const { subscribed, openPaywall } = useSubscription();
  const { state, unlocksToday, questionsToday, minutesToday, isUnlocked, relock, update } = useUnlock();
  const apps = state.blockedApps;
  const first = apps[0] ?? 'Instagram';
  const open = state.unlockedApp ?? first;

  return (
    <NightShell edges={['top']} glow="top">
      <View style={styles.head}>
        <Txt variant="captionStrong" style={{ color: night.faint }}>
          {formatLong(todayKey()).toUpperCase()}
        </Txt>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('LockRules')} hitSlop={8} style={styles.round}>
          <Icon name="settings" color="lagoonMuted" size={20} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Stone size={210} glow={0.25 + Math.min(1, questionsToday / DAILY_GLOW_TARGET) * 0.75} locked={!isUnlocked && subscribed} />
        <Txt align="center" style={[nightType.big, { color: night.white }]}>
          {String(questionsToday)}
        </Txt>
        <Txt variant="body" align="center" style={{ color: night.muted }}>
          {questionsToday === 1 ? 'SAT question instead of scrolling today' : 'SAT questions instead of scrolling today'}
        </Txt>
      </View>

      {!subscribed ? (
        <NightCard glow style={styles.card}>
          <Txt variant="h3" style={{ color: night.white }}>
            Locking is paused
          </Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            Start your free week to lock your apps. Practice stays free either way.
          </Txt>
          <NightButton testID="home-trial" label="Start my free week" onPress={openPaywall} />
        </NightCard>
      ) : isUnlocked ? (
        <NightCard glow style={styles.card}>
          <View style={styles.statusRow}>
            <AppTile app={open} size={44} />
            <View style={styles.flex}>
              <Txt variant="h3" style={{ color: night.white }}>
                {`${open} is open`}
              </Txt>
              <Txt variant="small" style={{ color: night.muted }}>
                {`${minutesLeft(state.unlockedUntil)} min left, then it locks on its own`}
              </Txt>
            </View>
          </View>
          <NightButton testID="relock" variant="quiet" label="Lock it now" onPress={relock} />
        </NightCard>
      ) : (
        <NightCard style={styles.card}>
          <View style={styles.cardHead}>
            <Txt variant="h3" style={{ color: night.white }}>
              {apps.length === 1 ? '1 app is resting' : `${apps.length} apps are resting`}
            </Txt>
            <Txt variant="label" style={{ color: colors.mint }} onPress={() => navigation.navigate('LockRules')}>
              Edit
            </Txt>
          </View>
          <View style={styles.tiles}>
            {apps.map((a) => (
              <LockedTile key={a} app={a} />
            ))}
          </View>
          <NightButton
            testID="try-unlock"
            label={`Unlock ${first} · ${state.unlockMinutes} min`}
            onPress={() => navigation.navigate('Unlock', { app: first, seed: randomSeed() })}
          />
        </NightCard>
      )}

      <View style={styles.stats}>
        <Stat value={unlocksToday} label={unlocksToday === 1 ? 'unlock' : 'unlocks'} />
        <Stat value={minutesToday} label="min earned" />
        <Stat value={state.totalQuestions} label="all-time" accent />
      </View>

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
          {`${state.questionsPerUnlock === 1 ? 'One question' : `${state.questionsPerUnlock} questions`} = ${state.unlockMinutes} minutes. Answer on SAT pace for up to 5 bonus minutes.`}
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

function Stat({ value, label, accent }: { value: number; label: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Txt variant="h2" style={{ color: accent ? colors.mint : night.white, fontVariant: ['tabular-nums'] }}>
        {String(value)}
      </Txt>
      <Txt variant="caption" style={{ color: night.faint }}>
        {label}
      </Txt>
    </View>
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
  hero: { alignItems: 'center', marginTop: -spacing.md, marginBottom: spacing.xl },
  card: { gap: spacing.lg, marginBottom: spacing.md },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
  stats: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radii.option,
    backgroundColor: night.raised,
    borderWidth: 1,
    borderColor: night.line,
  },
  planActions: { gap: spacing.xs },
  rule: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  note: { marginTop: spacing.md },
});
