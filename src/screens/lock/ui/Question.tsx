import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Icon } from '../../../components/Icon';
import type { OptionState } from '../../../components/OptionButton';
import { TopicArt } from '../../../components/TopicArt';
import { Txt } from '../../../components/Txt';
import { getTopic, type Problem } from '../../../engine';
import { formatClock, PACE_SECONDS } from '../../../services/unlock';
import { colors, layout, night, nightType, radii, spacing } from '../../../theme';
import { NightCard } from './Night';

export function NightPaceRing({ seconds, pace = PACE_SECONDS, size = 64, stroke = 6, label = true }: { seconds: number; pace?: number; size?: number; stroke?: number; label?: boolean }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, seconds / pace);
  const over = seconds > pace;
  return (
    <View style={{ width: size, height: size }} accessibilityLabel={`${formatClock(seconds)} used, SAT pace is ${formatClock(pace)}`}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={night.line} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={over ? night.sandLine : night.glow}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`}
          strokeDashoffset={circ * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      {label ? (
        <View style={styles.ringCenter}>
          <Txt variant="label" style={{ color: night.white, fontVariant: ['tabular-nums'] }}>
            {formatClock(seconds)}
          </Txt>
        </View>
      ) : null}
    </View>
  );
}

export function NightPrompt({ problem }: { problem: Problem }) {
  const topic = getTopic(problem.topicId);
  return (
    <View testID="problem-card" style={styles.prompt}>
      <View style={styles.topic}>
        <TopicArt topicId={problem.topicId} size={40} />
        <Txt variant="h3" color="inkMuted" style={styles.flex}>
          {topic?.name ?? ''}
        </Txt>
      </View>
      <Txt selectable testID="problem-prompt" style={[nightType.prompt, { color: colors.ink }]}>
        {problem.prompt}
      </Txt>
    </View>
  );
}

const BORDER: Record<OptionState, string> = {
  idle: night.liftLine,
  selected: colors.mint,
  correct: colors.mint,
  wrong: night.wrongLine,
  dim: night.line,
};

const FILL: Record<OptionState, string> = {
  idle: night.lift,
  selected: night.liftPressed,
  correct: night.correctFill,
  wrong: night.wrongFill,
  dim: night.raised,
};

const EDGE: Record<OptionState, string> = {
  idle: night.liftEdge,
  selected: night.mintEdge,
  correct: night.mintEdge,
  wrong: night.wrongEdge,
  dim: night.raisedEdge,
};

const BADGE: Record<OptionState, string> = {
  idle: night.glowSoft,
  selected: colors.mint,
  correct: colors.mint,
  wrong: night.wrongLine,
  dim: night.glowFaint,
};

export function NightChoice({ letter, label, state, onPress, testID }: { letter: string; label: string; state: OptionState; onPress: () => void; testID?: string }) {
  const marked = state === 'correct' || state === 'wrong' || state === 'selected';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.choice,
        { backgroundColor: FILL[state], borderColor: BORDER[state], borderBottomColor: EDGE[state] },
        pressed && state === 'idle' && styles.pressed,
        state === 'dim' && styles.dim,
      ]}
    >
      <View style={[styles.letter, { backgroundColor: BADGE[state] }]}>
        <Txt variant="h3" style={{ color: marked ? colors.lagoonEdge : state === 'dim' ? night.muted : colors.mint }}>
          {letter}
        </Txt>
      </View>
      <Txt style={[nightType.choice, styles.flex, { color: state === 'dim' ? night.muted : night.white }]}>{label}</Txt>
      {state === 'correct' ? <Icon name="check" color="mint" /> : null}
      {state === 'wrong' ? <Icon name="close" color="coral" /> : null}
    </Pressable>
  );
}

export function NightSolution({ problem }: { problem: Problem }) {
  return (
    <NightCard testID="solution-card" style={styles.solution}>
      <View style={styles.answer}>
        <View style={styles.flex}>
          <Txt variant="captionStrong" style={{ color: colors.mint }}>
            VERIFIED ANSWER
          </Txt>
          <Txt style={[nightType.answer, { color: night.white }]}>{problem.answer}</Txt>
        </View>
        <View style={styles.seal}>
          <Icon name="check" color="lagoonEdge" />
        </View>
      </View>
      <View>
        {problem.steps.map((s, i) => {
          const end = i === problem.steps.length - 1;
          return (
            <View key={i} style={styles.step}>
              <View style={styles.rail}>
                <View style={[styles.num, end && styles.numEnd]}>
                  <Txt variant="label" style={{ color: end ? colors.lagoonEdge : colors.mint }}>
                    {String(i + 1)}
                  </Txt>
                </View>
                {end ? null : <View style={styles.link} />}
              </View>
              <Txt variant="bodyStrong" style={[styles.stepText, !end && styles.stepGap]}>
                {s}
              </Txt>
            </View>
          );
        })}
      </View>
    </NightCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  ringCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  prompt: {
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderBottomWidth: layout.edge + 1,
    borderBottomColor: night.paperEdge,
  },
  topic: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  choice: {
    minHeight: layout.optionMinHeight + spacing.sm,
    borderRadius: radii.option,
    borderWidth: 1.5,
    borderBottomWidth: layout.edge,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  pressed: { borderBottomWidth: 1.5, marginTop: 2.5, backgroundColor: night.liftPressed },
  dim: { minHeight: layout.closeSize, paddingVertical: spacing.xs, opacity: 0.7 },
  letter: {
    width: 40,
    height: 36,
    borderRadius: radii.input - 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solution: { gap: spacing.lg, padding: spacing.lg, backgroundColor: night.lift, borderColor: night.liftLine, borderBottomColor: night.liftEdge },
  answer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.option,
    backgroundColor: night.answerFill,
  },
  seal: { width: 40, height: 40, borderRadius: radii.chip, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' },
  step: { flexDirection: 'row', gap: spacing.md },
  rail: { alignItems: 'center' },
  num: { width: 28, height: 28, borderRadius: radii.chip, backgroundColor: night.glowSoft, alignItems: 'center', justifyContent: 'center' },
  numEnd: { backgroundColor: colors.mint },
  link: { flex: 1, width: 2, marginVertical: spacing.xs, borderRadius: radii.chip, backgroundColor: night.liftLine },
  stepText: { flex: 1, paddingTop: 2, color: night.white },
  stepGap: { paddingBottom: spacing.lg },
});
