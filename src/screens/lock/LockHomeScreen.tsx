import { useNavigation } from '@react-navigation/native';
import { Platform, StyleSheet, View } from 'react-native';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { HeroCard } from '../../components/HeroCard';
import { Icon } from '../../components/Icon';
import { ScreenShell } from '../../components/ScreenShell';
import { Txt } from '../../components/Txt';
import { formatLong, todayKey } from '../../services/dates';
import { randomSeed } from '../../services/practice';
import { useUnlock } from '../../store/UnlockContext';
import { colors, radii, spacing } from '../../theme';

function minutesLeft(until: number | null): number {
  return until ? Math.max(1, Math.ceil((until - Date.now()) / 60000)) : 0;
}

export function LockHomeScreen() {
  const navigation = useNavigation();
  const { state, unlocksToday, questionsToday, minutesToday, isUnlocked, relock } = useUnlock();
  const apps = state.blockedApps;
  const first = apps[0] ?? 'Instagram';

  return (
    <ScreenShell edges={['top']}>
      <View style={styles.head}>
        <Txt variant="captionStrong" color="inkMuted">
          {formatLong(todayKey()).toUpperCase()}
        </Txt>
        <Txt variant="title">Today</Txt>
      </View>

      <HeroCard style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.lockBadge}>
            <Icon name="lock" color="lagoon" size={22} />
          </View>
          <View style={styles.flex}>
            <Txt variant="h2" color="onPrimary">
              {isUnlocked
                ? `${state.unlockedApp ?? first} is open for ${minutesLeft(state.unlockedUntil)} more min`
                : apps.length === 1
                  ? `${first} is locked`
                  : `${apps.length || 'No'} apps are locked`}
            </Txt>
            <Txt variant="small" color="lagoonMuted">
              {isUnlocked ? 'It locks again on its own.' : 'Open one and CalmLock asks for one SAT question first.'}
            </Txt>
          </View>
        </View>
        {apps.length ? (
          <View style={styles.appRow}>
            {apps.map((a) => (
              <View key={a} style={styles.appPill}>
                <Txt variant="caption" color="onPrimary">
                  {a}
                </Txt>
              </View>
            ))}
          </View>
        ) : null}
        {isUnlocked ? (
          <Button testID="relock" variant="light" label="Lock it now" onPress={relock} />
        ) : (
          <Button
            testID="try-unlock"
            variant="light"
            label="Try an unlock"
            onPress={() => navigation.navigate('Unlock', { app: first, seed: randomSeed() })}
          />
        )}
      </HeroCard>

      <View style={styles.stats}>
        <Stat value={questionsToday} label="SAT questions instead of scrolling" />
        <Stat value={unlocksToday} label={unlocksToday === 1 ? 'unlock today' : 'unlocks today'} />
        <Stat value={minutesToday} label="minutes earned" />
      </View>

      <Card style={styles.card}>
        <View style={styles.cardHead}>
          <Txt variant="h3">Your unlock rule</Txt>
          <Button label="Edit" variant="ghost" compact onPress={() => navigation.navigate('LockRules')} />
        </View>
        <Txt variant="body" color="inkMuted">
          {`${state.questionsPerUnlock === 1 ? 'One question' : `${state.questionsPerUnlock} questions`} earns ${state.unlockMinutes} minutes, plus a bonus for answering on SAT pace.`}
        </Txt>
      </Card>

      <Card variant="inset" style={styles.card}>
        <Txt variant="captionStrong" color="inkMuted">
          TOTAL SO FAR
        </Txt>
        <Txt variant="body">
          {state.totalQuestions === 0
            ? 'Your first unlock adds your first SAT question here.'
            : `${state.totalQuestions} SAT questions answered across ${state.totalUnlocks} unlocks. They count toward your Progress tab too.`}
        </Txt>
      </Card>

      {Platform.OS !== 'ios' ? (
        <Txt variant="small" color="inkMuted" align="center" style={styles.note}>
          App blocking runs on iPhone. Here you can practise the unlock questions.
        </Txt>
      ) : null}
    </ScreenShell>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Txt variant="h2" style={styles.num}>
        {String(value)}
      </Txt>
      <Txt variant="caption" color="inkMuted">
        {label}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: spacing.xs },
  head: { marginBottom: spacing.xl },
  hero: { gap: spacing.lg, marginBottom: spacing.xl },
  heroTop: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  lockBadge: {
    width: 44,
    height: 44,
    borderRadius: radii.chip,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  appPill: { backgroundColor: colors.lagoonTrack, borderRadius: radii.chip, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  stats: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl },
  stat: {
    flex: 1,
    gap: 2,
    padding: spacing.md,
    borderRadius: radii.option,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderBottomWidth: 3,
    borderBottomColor: colors.edge,
    backgroundColor: colors.surface,
  },
  num: { fontVariant: ['tabular-nums'] },
  card: { marginBottom: spacing.lg },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  note: { marginTop: spacing.sm },
});
