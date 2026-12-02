import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { OptionState } from '../../components/OptionButton';
import { LETTERS } from '../../components/PromptCard';
import { Txt } from '../../components/Txt';
import type { ExamId, Problem, Topic } from '../../engine';
import { resultHaptic } from '../../services/haptics';
import {
  buildUnlockPack,
  EMERGENCY_MINUTES,
  EMERGENCY_SECONDS,
  formatClock,
  freshQuestion,
  minutesEarned,
  PACE_SECONDS,
  paceLabel,
  appIs,
  RETRIES_PER_QUESTION,
  type Earned,
} from '../../services/unlock';
import { colors, night, nightType, radii, spacing } from '../../theme';
import { AppMark } from './ui/LockedApps';
import { NightButton, NightCard, NightShell, NightTop } from './ui/Night';
import { NightChoice, NightPaceRing, NightPrompt, NightSolution } from './ui/Question';
import { Stone } from './ui/Stone';

export type ChallengeDemo = 'question' | 'wrong' | 'result' | 'emergency';

interface Props {
  app: string;
  exam: ExamId;
  weak: Topic[];
  count: number;
  baseMinutes: number;
  seed: number;
  emergencyLeft: number;
  demo?: ChallengeDemo;
  preview?: boolean;
  onAnswer?: (problem: Problem, correct: boolean) => void;
  onUnlocked: (earned: Earned, questions: number) => void;
  onEmergency?: () => void;
  onClose: () => void;
  onDone: () => void;
}

type Phase = 'question' | 'result' | 'emergency';

const DEMO_SECONDS = 41;
const DEMO_WRONG_SCROLL = 300;

export function UnlockChallenge({
  app,
  exam,
  weak,
  count,
  baseMinutes,
  seed,
  emergencyLeft,
  demo,
  preview,
  onAnswer,
  onUnlocked,
  onEmergency,
  onClose,
  onDone,
}: Props) {
  const [pack] = useState(() => buildUnlockPack(exam, weak, count, seed));
  const [slot, setSlot] = useState(0);
  const [problem, setProblem] = useState<Problem>(pack[0]);
  const [attempt, setAttempt] = useState(0);
  const [chosen, setChosen] = useState<number | null>(() =>
    demo === 'wrong' ? (pack[0].answerIndex + 1) % pack[0].choices.length : null,
  );
  const [results, setResults] = useState<boolean[]>(() => (demo === 'result' ? pack.map(() => true) : []));
  const [elapsed, setElapsed] = useState(demo ? DEMO_SECONDS : 0);
  const [used, setUsed] = useState(demo === 'result' ? DEMO_SECONDS * count : 0);
  const [phase, setPhase] = useState<Phase>(demo === 'result' ? 'result' : demo === 'emergency' ? 'emergency' : 'question');
  const [earned, setEarned] = useState<Earned | null>(() =>
    demo === 'result' ? minutesEarned({ correct: count, total: count, secondsUsed: DEMO_SECONDS * count, baseMinutes }) : null,
  );
  const [waited, setWaited] = useState(demo === 'emergency' ? 12 : 0);

  const answered = chosen !== null;
  const correct = answered && chosen === problem.answerIndex;

  useEffect(() => {
    if (demo || phase !== 'question' || answered) return;
    const start = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, [demo, phase, answered, problem.id]);

  useEffect(() => {
    if (demo || phase !== 'emergency' || waited >= EMERGENCY_SECONDS) return;
    const id = setInterval(() => setWaited((w) => Math.min(EMERGENCY_SECONDS, w + 1)), 1000);
    return () => clearInterval(id);
  }, [demo, phase, waited]);

  const choose = (i: number) => {
    if (answered) return;
    const ok = i === problem.answerIndex;
    setChosen(i);
    setUsed((u) => u + elapsed);
    resultHaptic(ok);
    onAnswer?.(problem, ok);
  };

  const finish = (all: boolean[]) => {
    const e = minutesEarned({ correct: all.filter(Boolean).length, total: pack.length, secondsUsed: used, baseMinutes });
    setEarned(e);
    setPhase('result');
    onUnlocked(e, all.length);
  };

  const nextSlot = (ok: boolean) => {
    const all = [...results, ok];
    setResults(all);
    if (slot + 1 >= pack.length) {
      finish(all);
      return;
    }
    setSlot(slot + 1);
    setProblem(pack[slot + 1]);
    setAttempt(0);
    setChosen(null);
    setElapsed(0);
  };

  const retry = () => {
    setProblem(freshQuestion(exam, problem, seed + slot * 31 + attempt * 7 + 3));
    setAttempt(attempt + 1);
    setChosen(null);
    setElapsed(0);
  };

  const optionState = (i: number): OptionState => {
    if (!answered) return 'idle';
    if (i === problem.answerIndex) return 'correct';
    if (i === chosen) return 'wrong';
    return 'dim';
  };

  if (phase === 'emergency') {
    const ready = waited >= EMERGENCY_SECONDS;
    return (
      <NightShell
        glow="center"
        header={<NightTop onBack={() => setPhase('question')} />}
        footer={
          <NightButton
            testID="emergency-open"
            variant={ready ? 'mint' : 'quiet'}
            label={ready ? `Open ${app} for ${EMERGENCY_MINUTES} min` : `Wait ${EMERGENCY_SECONDS - waited} s`}
            disabled={!ready}
            onPress={() => onEmergency?.()}
          />
        }
        contentStyle={styles.centerContent}
      >
        <View style={styles.breath}>
          <View style={styles.breathArt}>
            <NightPaceRing seconds={waited} pace={EMERGENCY_SECONDS} size={236} stroke={5} label={false} />
            <View style={styles.breathStone}>
              <Stone size={190} glow={0.3 + (waited / EMERGENCY_SECONDS) * 0.7} ripples={2} />
            </View>
          </View>
          <Txt variant="title" align="center" style={{ color: night.white }}>
            {waited % 8 < 4 ? 'Breathe in slowly' : 'And let it out'}
          </Txt>
          <Txt variant="body" align="center" style={{ color: night.muted }}>
            {`Emergency unlocks skip the question. ${emergencyLeft} left today, back at midnight.`}
          </Txt>
        </View>
      </NightShell>
    );
  }

  if (phase === 'result' && earned) {
    const solved = results.filter(Boolean).length;
    return (
      <NightShell
        glow="center"
        footer={<NightButton testID="unlock-done" label={preview ? 'Continue' : `Open ${app}`} onPress={onDone} />}
        contentStyle={styles.centerContent}
      >
        <View style={styles.result}>
          <Stone size={230} glow={1} ripples={3}>
            <Txt align="center" style={[nightType.big, { color: colors.lagoonEdge }]}>
              {String(earned.total)}
            </Txt>
            <Txt variant="captionStrong" align="center" style={{ color: colors.lagoonEdge }}>
              MINUTES
            </Txt>
          </Stone>
          <Txt variant="title" align="center" style={{ color: night.white }}>
            {preview ? `That opens ${app} for ${earned.total} min` : `${appIs(app)} open for ${earned.total} min`}
          </Txt>
          <Txt variant="body" align="center" style={{ color: night.muted }}>
            {preview ? 'This is exactly what happens when you open a locked app.' : 'It locks again on its own. No need to watch the clock.'}
          </Txt>
          <View style={styles.pills}>
            <Pill label="Unlock" value={`${earned.base} min`} />
            <Pill label="On-pace bonus" value={earned.bonus ? `+${earned.bonus} min` : 'none'} strong={!!earned.bonus} />
            <Pill label="Your time" value={`${formatClock(used)} / ${formatClock(PACE_SECONDS * pack.length)}`} />
          </View>
          <Txt variant="small" align="center" style={{ color: night.faint }}>
            {`${solved} of ${pack.length} correct · ${paceLabel(pack.length ? used / pack.length : 0)}`}
          </Txt>
        </View>
      </NightShell>
    );
  }

  const last = slot + 1 >= pack.length;
  const canRetry = answered && !correct && attempt < RETRIES_PER_QUESTION;

  return (
    <NightShell
      startAt={demo === 'wrong' ? DEMO_WRONG_SCROLL : undefined}
      header={
        <NightTop
          onBack={onClose}
          icon="close"
          progress={pack.length > 1 ? (slot + (answered ? 1 : 0)) / pack.length : undefined}
          right={<NightPaceRing seconds={elapsed} />}
        />
      }
      footer={
        answered ? (
          <View style={styles.footer}>
            {canRetry ? (
              <NightButton testID="unlock-retry" label="Try a fresh question" onPress={retry} />
            ) : (
              <NightButton testID="unlock-next" label={last ? `Unlock ${app}` : 'Next question'} onPress={() => nextSlot(correct)} />
            )}
            {canRetry ? (
              <NightButton label={last ? `Unlock ${app} anyway` : 'Skip to the next one'} variant="link" onPress={() => nextSlot(false)} />
            ) : null}
          </View>
        ) : undefined
      }
    >
      <View style={styles.head}>
        <View style={styles.appRow}>
          <AppMark app={app} size={28} />
          <Txt variant="label" style={{ color: night.muted }}>
            {`${appIs(app)} resting`}
          </Txt>
        </View>
        <Txt variant="title" style={{ color: night.white }}>
          {pack.length > 1 ? `Question ${slot + 1} of ${pack.length}` : 'One question to unlock'}
        </Txt>
        <Txt variant="small" style={{ color: night.faint }}>
          {`SAT pace is ${formatClock(PACE_SECONDS)}. Going over only trims the bonus.`}
        </Txt>
      </View>
      <NightPrompt problem={problem} />
      <View style={styles.options}>
        {problem.choices.map((c, i) => (
          <NightChoice
            key={`${problem.id}-${i}`}
            testID={`unlock-option-${i}`}
            letter={LETTERS[i]}
            label={c}
            state={optionState(i)}
            onPress={() => choose(i)}
          />
        ))}
      </View>
      {answered ? (
        correct ? (
          <NightCard style={[styles.feedback, styles.feedbackOk]}>
            <Txt variant="h3" style={{ color: colors.mint }}>
              {`Correct in ${formatClock(elapsed)}`}
            </Txt>
          </NightCard>
        ) : (
          <View style={styles.feedbackStack}>
            <NightCard style={[styles.feedback, styles.feedbackWrong]}>
              <Txt variant="h3" style={{ color: night.wrongLine }}>
                Not this time. Here’s the path
              </Txt>
            </NightCard>
            <NightSolution problem={problem} />
          </View>
        )
      ) : emergencyLeft > 0 && onEmergency && !preview ? (
        <View style={styles.emergency}>
          <NightButton
            testID="emergency-start"
            variant="link"
            label={`Emergency unlock · ${emergencyLeft} left today`}
            onPress={() => {
              setWaited(0);
              setPhase('emergency');
            }}
          />
        </View>
      ) : null}
    </NightShell>
  );
}

function Pill({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={[styles.pill, strong && styles.pillStrong]}>
      <Txt variant="caption" style={{ color: night.faint }}>
        {label}
      </Txt>
      <Txt variant="label" style={{ color: strong ? colors.mint : night.white }}>
        {value}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.lg },
  appRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  options: { gap: spacing.sm, marginTop: spacing.md },
  feedback: { marginTop: spacing.lg, paddingVertical: spacing.lg },
  feedbackOk: { borderColor: colors.correct, backgroundColor: night.correctSoft },
  feedbackWrong: { borderColor: night.wrongLine, backgroundColor: night.wrongSoft },
  feedbackStack: { gap: spacing.md },
  footer: { gap: spacing.xs },
  emergency: { marginTop: spacing.xxl, alignItems: 'center' },
  centerContent: { justifyContent: 'center' },
  breath: { alignItems: 'center', gap: spacing.lg, paddingHorizontal: spacing.sm },
  breathArt: { width: 236, height: 236, alignItems: 'center', justifyContent: 'center' },
  breathStone: { position: 'absolute' },
  result: { alignItems: 'center', gap: spacing.md },
  pills: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm, marginTop: spacing.sm },
  pill: {
    minWidth: 96,
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.input,
    backgroundColor: night.raised,
    borderWidth: 1,
    borderColor: night.line,
  },
  pillStrong: { borderColor: night.lineStrong },
});
