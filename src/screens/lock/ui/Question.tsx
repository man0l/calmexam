import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Icon } from '../../../components/Icon';
import type { OptionState } from '../../../components/OptionButton';
import { Txt } from '../../../components/Txt';
import { getTopic, type Problem } from '../../../engine';
import { formatClock, PACE_SECONDS } from '../../../services/unlock';
import { colors, fonts, layout, night, radii, spacing } from '../../../theme';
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
    <NightCard style={styles.prompt}>
      <Txt variant="captionStrong" style={{ color: colors.mint }}>
        {(topic?.name ?? '').toUpperCase()}
      </Txt>
      <Txt variant="math" selectable testID="problem-prompt" style={{ color: night.white }}>
        {problem.prompt}
      </Txt>
    </NightCard>
  );
}

const BORDER: Record<OptionState, string> = {
  idle: night.line,
  selected: colors.mint,
  correct: colors.correct,
  wrong: night.wrongLine,
  dim: night.line,
};

const FILL: Record<OptionState, string> = {
  idle: night.raised,
  selected: night.raisedPressed,
  correct: night.correctSoft,
  wrong: night.wrongSoft,
  dim: night.raised,
};

export function NightChoice({ letter, label, state, onPress, testID }: { letter: string; label: string; state: OptionState; onPress: () => void; testID?: string }) {
  const marked = state === 'correct' || state === 'wrong';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.choice,
        { backgroundColor: FILL[state], borderColor: BORDER[state] },
        pressed && state === 'idle' && styles.pressed,
        state === 'dim' && styles.dim,
      ]}
    >
      <View style={[styles.letter, state === 'correct' && { backgroundColor: colors.correct }, state === 'wrong' && { backgroundColor: night.wrongLine }]}>
        <Txt variant="label" style={{ color: marked ? night.white : night.muted }}>
          {letter}
        </Txt>
      </View>
      <Txt variant="math" style={[styles.flex, { color: night.white }]}>
        {label}
      </Txt>
      {state === 'correct' ? <Icon name="check" color="mint" /> : null}
      {state === 'wrong' ? <Icon name="close" color="coral" /> : null}
    </Pressable>
  );
}

export function NightSolution({ problem }: { problem: Problem }) {
  return (
    <NightCard style={styles.solution}>
      <View style={styles.verified}>
        <Icon name="check" color="mint" size={18} />
        <Txt variant="captionStrong" style={{ color: colors.mint }}>
          VERIFIED ANSWER
        </Txt>
      </View>
      <Txt variant="math" style={{ color: night.white, fontFamily: fonts.semibold }}>
        {problem.answer}
      </Txt>
      {problem.steps.map((s, i) => (
        <View key={i} style={styles.step}>
          <View style={styles.num}>
            <Txt variant="captionStrong" style={{ color: colors.mint }}>
              {String(i + 1)}
            </Txt>
          </View>
          <Txt variant="body" style={[styles.flex, { color: night.muted }]}>
            {s}
          </Txt>
        </View>
      ))}
    </NightCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  ringCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  prompt: { gap: spacing.sm },
  choice: {
    minHeight: layout.optionMinHeight,
    borderRadius: radii.option,
    borderWidth: 1.5,
    borderBottomWidth: layout.edge,
    borderBottomColor: night.raisedEdge,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pressed: { borderBottomWidth: 1.5, marginTop: 2.5, backgroundColor: night.raisedPressed },
  dim: { opacity: 0.45 },
  letter: {
    width: 34,
    height: 34,
    borderRadius: radii.input - 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: night.bgDeep,
  },
  solution: { gap: spacing.md },
  verified: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  step: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  num: {
    width: 24,
    height: 24,
    marginTop: 1,
    borderRadius: radii.chip,
    backgroundColor: night.glowSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
