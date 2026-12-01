import { StyleSheet, View } from 'react-native';
import { Chip } from '../../components/Chip';
import { Icon } from '../../components/Icon';
import { Txt } from '../../components/Txt';
import { QUESTION_COUNTS, UNLOCK_MINUTES, FREE_UNLOCK_MINUTES, type QuestionCount, type UnlockMinutes } from '../../services/unlock';
import { colors, radii, spacing } from '../../theme';

export const COMMON_APPS = ['Instagram', 'TikTok', 'YouTube', 'Snapchat', 'X', 'Reddit', 'Facebook', 'Netflix', 'Games'];

export function AppPicker({ selected, onChange }: { selected: string[]; onChange: (apps: string[]) => void }) {
  const toggle = (app: string) =>
    onChange(selected.includes(app) ? selected.filter((a) => a !== app) : [...selected, app]);
  return (
    <View style={styles.chips}>
      {COMMON_APPS.map((app) => (
        <Chip key={app} label={app} selected={selected.includes(app)} onPress={() => toggle(app)} />
      ))}
    </View>
  );
}

interface RulesProps {
  questions: QuestionCount;
  minutes: UnlockMinutes;
  pro: boolean;
  onQuestions: (q: QuestionCount) => void;
  onMinutes: (m: UnlockMinutes) => void;
  onLocked: () => void;
}

export function RulesEditor({ questions, minutes, pro, onQuestions, onMinutes, onLocked }: RulesProps) {
  return (
    <View style={styles.rules}>
      <View style={styles.group}>
        <Txt variant="h3">Questions per unlock</Txt>
        <View style={styles.chips}>
          {QUESTION_COUNTS.map((q) => (
            <Chip key={q} label={q === 1 ? '1 question' : `${q} questions`} selected={questions === q} onPress={() => onQuestions(q)} />
          ))}
        </View>
        <Txt variant="small" color="inkMuted">
          About 95 seconds each, the Digital SAT pace.
        </Txt>
      </View>
      <View style={styles.group}>
        <View style={styles.titleRow}>
          <Txt variant="h3">Minutes per unlock</Txt>
          {!pro ? (
            <View style={styles.pro}>
              <Txt variant="captionStrong" color="amberText">
                PRO
              </Txt>
            </View>
          ) : null}
        </View>
        <View style={styles.chips}>
          {UNLOCK_MINUTES.map((m) => {
            const locked = !pro && m !== FREE_UNLOCK_MINUTES;
            return (
              <Chip
                key={m}
                label={`${m} min`}
                selected={minutes === m}
                onPress={() => (locked ? onLocked() : onMinutes(m))}
              />
            );
          })}
        </View>
        <Txt variant="small" color="inkMuted">
          Answer on pace and earn up to 5 bonus minutes.
        </Txt>
      </View>
    </View>
  );
}

export function ShieldPreview({ app, minutes, questions }: { app: string; minutes: number; questions: number }) {
  return (
    <View style={styles.shield} accessibilityLabel={`${app} is locked. Answer ${questions} SAT question to earn ${minutes} minutes`}>
      <View style={styles.shieldIcon}>
        <Icon name="lock" color="lagoon" size={26} />
      </View>
      <Txt variant="h2" color="onPrimary" align="center">
        {`${app} is locked`}
      </Txt>
      <Txt variant="small" color="lagoonMuted" align="center">
        {questions === 1 ? `Answer one SAT question to earn ${minutes} minutes.` : `Answer ${questions} SAT questions to earn ${minutes} minutes.`}
      </Txt>
      <View style={styles.shieldButton}>
        <Txt variant="label" color="lagoon">
          {`Earn ${minutes} minutes`}
        </Txt>
      </View>
      <Txt variant="caption" color="lagoonMuted">
        Close
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  rules: { gap: spacing.xxl },
  group: { gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  pro: { backgroundColor: colors.amberSoft, borderRadius: radii.chip, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  shield: {
    backgroundColor: colors.lagoon,
    borderRadius: radii.hero,
    borderBottomWidth: 5,
    borderBottomColor: colors.lagoonEdge,
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.md,
  },
  shieldIcon: {
    width: 56,
    height: 56,
    borderRadius: radii.chip,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldButton: {
    alignSelf: 'stretch',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.button,
    paddingVertical: spacing.md,
    marginTop: spacing.xs,
  },
});
