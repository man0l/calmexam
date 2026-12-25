import { StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { TopicArt } from '../../components/TopicArt';
import { Txt } from '../../components/Txt';
import { topicsFor, type Topic } from '../../engine';
import { useWeakTopics } from '../../hooks/useWeakTopics';
import { todayKey, weekdayInitial } from '../../services/dates';
import { accuracy } from '../../services/practice';
import { weekKeys } from '../../services/streak';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { colors, layout, night, radii, spacing } from '../../theme';
import type { TopicStat } from '../../types';
import { LiftedCard, StatPanel } from './ui/Lifted';
import { NightCard, NightHeading, NightShell } from './ui/Night';

const MEASURED_ATTEMPTS = 3;
const STRONG_ACCURACY = 0.8;
const ART_SIZE = 60;

function isMeasured(stat: TopicStat | undefined): boolean {
  return (stat?.attempts ?? 0) >= MEASURED_ATTEMPTS;
}

function isWeak(stat: TopicStat | undefined): boolean {
  return isMeasured(stat) && (accuracy(stat) ?? 1) < STRONG_ACCURACY;
}

function headingFor(anyWeak: boolean, anyMeasured: boolean): { title: string; subtitle: string } {
  if (anyWeak) return { title: 'What you miss most', subtitle: 'Unlock questions lean on these topics first.' };
  if (anyMeasured) return { title: 'No weak spots right now', subtitle: 'Unlock questions lean on these topics. Miss a few and the list changes.' };
  return { title: 'Learning what you miss', subtitle: 'Answer a few unlock questions and your weakest topics show up here.' };
}

export function LockProgressScreen() {
  const { profile } = useProfile();
  const { progress, totalSolved, totalCorrect, streak, best } = useProgress();
  const weak = useWeakTopics();
  const topics = topicsFor(profile.exam);
  const stats = progress.topics;
  const overall = totalSolved ? `${Math.round((totalCorrect / totalSolved) * 100)}%` : '–';
  const heading = headingFor(
    weak.some((t) => isWeak(stats[t.id])),
    topics.some((t) => isMeasured(stats[t.id])),
  );
  const ranked = [...topics].sort((a, b) => (accuracy(stats[a.id]) ?? 2) - (accuracy(stats[b.id]) ?? 2));

  return (
    <NightShell edges={['top']} glow="top">
      <NightHeading title={heading.title} subtitle={heading.subtitle} />

      <LiftedCard testID="weak-topics" style={styles.hero}>
        {weak.map((t, i) => (
          <WeakRow key={t.id} topic={t} index={i} stat={stats[t.id]} />
        ))}
        <View style={styles.next}>
          <Icon name="lock" color="mint" size={layout.iconSmall} />
          <Txt variant="label" style={[styles.flex, { color: night.white }]}>
            Your next unlock starts here
          </Txt>
        </View>
      </LiftedCard>

      <StatPanel
        style={styles.stats}
        items={[
          { value: String(totalSolved), label: 'solved' },
          { value: overall, label: 'accuracy' },
          { value: String(best), label: 'best streak' },
        ]}
      />

      <NightCard style={styles.card}>
        <View style={styles.cardHead}>
          <Txt variant="h3" style={{ color: night.white }}>
            This week
          </Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            {`${streak}-day streak`}
          </Txt>
        </View>
        <NightWeek days={progress.days} />
      </NightCard>

      <NightCard style={styles.card}>
        <Txt variant="h3" style={{ color: night.white }}>
          Accuracy by topic
        </Txt>
        {ranked.map((t) => (
          <TopicRow key={t.id} topic={t} stat={stats[t.id]} focus={weak.some((w) => w.id === t.id) && isWeak(stats[t.id])} />
        ))}
      </NightCard>
    </NightShell>
  );
}

function Bar({ value, weak }: { value: number; weak: boolean }) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${value * 100}%`, backgroundColor: weak ? night.wrongLine : colors.mint }]} />
    </View>
  );
}

function WeakRow({ topic, index, stat }: { topic: Topic; index: number; stat: TopicStat | undefined }) {
  const attempts = stat?.attempts ?? 0;
  const missed = attempts - (stat?.correct ?? 0);
  return (
    <View style={styles.weakRow}>
      <TopicArt topicId={topic.id} index={index} size={ART_SIZE} />
      <View style={styles.weakBody}>
        <Txt variant="h3" style={{ color: night.white }}>
          {topic.name}
        </Txt>
        <Txt variant="label" style={{ color: missed ? night.wrongLine : night.muted }}>
          {attempts ? `Missed ${missed} of ${attempts}` : 'Not tried yet'}
        </Txt>
        <Bar value={attempts ? missed / attempts : 0} weak />
      </View>
    </View>
  );
}

function TopicRow({ topic, stat, focus }: { topic: Topic; stat: TopicStat | undefined; focus: boolean }) {
  const acc = accuracy(stat);
  return (
    <View style={styles.topic}>
      <View style={styles.cardHead}>
        <Txt variant="label" style={[styles.flex, { color: night.white }]}>
          {topic.name}
        </Txt>
        <Txt variant="small" style={[styles.num, { color: night.muted }]}>
          {acc === null || !stat ? 'Not started' : `${Math.round(acc * 100)}% · ${stat.correct}/${stat.attempts}`}
        </Txt>
      </View>
      <Bar value={acc ?? 0} weak={focus} />
    </View>
  );
}

function NightWeek({ days }: { days: Record<string, number> }) {
  const today = todayKey();
  return (
    <View style={styles.cardHead}>
      {weekKeys(today).map((k, i) => {
        const done = (days[k] ?? 0) > 0;
        return (
          <View key={k} style={styles.day}>
            <Txt variant="caption" style={{ color: k === today ? night.white : night.muted }}>
              {weekdayInitial(k)}
            </Txt>
            <View
              style={[
                styles.stone,
                { transform: [{ rotate: `${i % 2 === 0 ? -6 : 5}deg` }] },
                done && styles.stoneDone,
                k === today && !done && styles.stoneToday,
              ]}
            >
              {done ? <Icon name="check" color="lagoon" size={layout.iconSmall} /> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  num: { fontVariant: ['tabular-nums'] },
  hero: { gap: spacing.xl, marginBottom: spacing.md },
  weakRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  weakBody: { flex: 1, gap: spacing.xs },
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.input,
    backgroundColor: night.liftedInset,
  },
  stats: { marginBottom: spacing.md },
  card: { gap: spacing.lg, marginBottom: spacing.md },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  topic: { gap: spacing.sm },
  track: { height: layout.barHeight, borderRadius: radii.chip, backgroundColor: night.line, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radii.chip },
  day: { alignItems: 'center', gap: spacing.xs },
  stone: {
    width: 36,
    height: 32,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: night.line,
  },
  stoneDone: { backgroundColor: colors.mint, borderBottomWidth: 3, borderBottomColor: night.mintEdge },
  stoneToday: { borderWidth: 2, borderColor: colors.mint },
});
