import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { HeroCard } from '../../components/HeroCard';
import { Icon } from '../../components/Icon';
import { OptionButton, type OptionState } from '../../components/OptionButton';
import { PaceRing } from '../../components/PaceRing';
import { SegmentedProgress } from '../../components/ProgressBar';
import { LETTERS, PromptCard } from '../../components/PromptCard';
import { ScreenShell } from '../../components/ScreenShell';
import { SolutionCard } from '../../components/SolutionCard';
import { TopBar } from '../../components/TopBar';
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
  RETRIES_PER_QUESTION,
  type Earned,
} from '../../services/unlock';
import { colors, radii, spacing } from '../../theme';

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
const DEMO_WRONG_SCROLL = 330;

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
      <ScreenShell
        header={<TopBar onBack={() => setPhase('question')} />}
        footer={
          <Button
            testID="emergency-open"
            label={ready ? `Open ${app} for ${EMERGENCY_MINUTES} min` : `Wait ${EMERGENCY_SECONDS - waited} s`}
            disabled={!ready}
            onPress={() => onEmergency?.()}
          />
        }
        contentStyle={styles.centerContent}
      >
        <View style={styles.breath}>
          <PaceRing seconds={waited} pace={EMERGENCY_SECONDS} size={168} />
          <Txt variant="title" align="center">
            Take one slow breath
          </Txt>
          <Txt variant="body" color="inkMuted" align="center">
            {`Emergency unlocks skip the question. You have ${emergencyLeft} left today, and they reset at midnight.`}
          </Txt>
        </View>
      </ScreenShell>
    );
  }

  if (phase === 'result' && earned) {
    return (
      <ScreenShell footer={<Button testID="unlock-done" label={preview ? 'Continue' : `Open ${app}`} onPress={onDone} />}>
        <HeroCard style={styles.hero}>
          <View style={styles.resultIcon}>
            <Icon name="check" color="lagoon" size={28} />
          </View>
          <Txt variant="title" color="onPrimary">
            {preview ? `That would unlock ${app} for ${earned.total} min` : `${app} unlocked for ${earned.total} min`}
          </Txt>
          <Txt variant="body" color="lagoonMuted">
            {preview ? 'This is exactly what happens when you open a blocked app.' : 'It locks again on its own. No need to watch the clock.'}
          </Txt>
        </HeroCard>
        <Card>
          <Row label="Unlock" value={`${earned.base} min`} />
          <Row label="On-pace bonus" value={earned.bonus ? `+${earned.bonus} min` : 'none this time'} />
          <View style={styles.divider} />
          <Row label="Questions" value={`${results.filter(Boolean).length} of ${pack.length} correct`} />
          <Row label="Your time" value={`${formatClock(used)} · SAT pace ${formatClock(PACE_SECONDS * pack.length)}`} />
        </Card>
        <Txt variant="small" color="inkMuted" align="center" style={styles.note}>
          {paceLabel(pack.length ? used / pack.length : 0)}
        </Txt>
      </ScreenShell>
    );
  }

  const last = slot + 1 >= pack.length;
  const canRetry = answered && !correct && attempt < RETRIES_PER_QUESTION;

  return (
    <ScreenShell
      startAt={demo === 'wrong' ? DEMO_WRONG_SCROLL : undefined}
      header={
        <TopBar
          onBack={onClose}
          backIcon="close"
          center={pack.length > 1 ? <SegmentedProgress total={pack.length} done={slot + (answered ? 1 : 0)} /> : undefined}
          right={<PaceRing seconds={elapsed} />}
        />
      }
      footer={
        answered ? (
          <>
            {canRetry ? (
              <Button testID="unlock-retry" label="Try a fresh question" onPress={retry} />
            ) : (
              <Button
                testID="unlock-next"
                label={last ? `Unlock ${app}` : 'Next question'}
                onPress={() => nextSlot(correct)}
              />
            )}
            {canRetry ? <Button label={last ? `Unlock ${app} anyway` : 'Skip to the next one'} variant="ghost" onPress={() => nextSlot(false)} /> : null}
          </>
        ) : undefined
      }
    >
      <View style={styles.head}>
        <View style={styles.appRow}>
          <Icon name="lock" color="primary" size={18} />
          <Txt variant="label" color="primary">
            {app}
          </Txt>
        </View>
        <Txt variant="title">{pack.length > 1 ? `Question ${slot + 1} of ${pack.length}` : 'One question to unlock'}</Txt>
        <Txt variant="small" color="inkMuted">
          {`Digital SAT pace is about ${formatClock(PACE_SECONDS)} a question. Going over only trims the bonus.`}
        </Txt>
      </View>
      <PromptCard problem={problem} />
      <View style={styles.options}>
        {problem.choices.map((c, i) => (
          <OptionButton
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
          <Card variant="correct" style={styles.feedback}>
            <Txt variant="h3" color="correctEdge">
              {`Correct in ${formatClock(elapsed)}`}
            </Txt>
          </Card>
        ) : (
          <View style={styles.feedbackStack}>
            <Card variant="wrong" style={styles.feedback}>
              <Txt variant="h3" color="wrongText">
                Not this time. Here is how it works
              </Txt>
            </Card>
            <SolutionCard problem={problem} />
          </View>
        )
      ) : emergencyLeft > 0 && onEmergency && !preview ? (
        <View style={styles.emergency}>
          <Button
            testID="emergency-start"
            label={`Emergency unlock (${emergencyLeft} left today)`}
            variant="ghost"
            compact
            onPress={() => {
              setWaited(0);
              setPhase('emergency');
            }}
          />
        </View>
      ) : null}
    </ScreenShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Txt variant="body" color="inkMuted">
        {label}
      </Txt>
      <Txt variant="bodyStrong">{value}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.lg },
  appRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  options: { gap: spacing.sm, marginTop: spacing.md },
  feedback: { marginTop: spacing.lg, paddingVertical: spacing.lg },
  feedbackStack: { gap: spacing.md },
  emergency: { marginTop: spacing.xxl, alignItems: 'center' },
  centerContent: { flexGrow: 1, justifyContent: 'center' },
  breath: { alignItems: 'center', gap: spacing.lg, paddingHorizontal: spacing.sm },
  hero: { marginBottom: spacing.xl },
  resultIcon: {
    width: 52,
    height: 52,
    borderRadius: radii.chip,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { height: 1.5, backgroundColor: colors.inset },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
  note: { marginTop: spacing.lg },
});
