import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../../components/Icon';
import { Txt } from '../../../components/Txt';
import { tapHaptic } from '../../../services/haptics';
import { FREE_UNLOCK_MINUTES, QUESTION_COUNTS, UNLOCK_MINUTES, type QuestionCount, type UnlockMinutes } from '../../../services/unlock';
import { colors, layout, night, nightType, radii, spacing } from '../../../theme';
import { AppTile } from './Art';
import { NightCard } from './Night';

export const COMMON_APPS = ['Instagram', 'TikTok', 'Snapchat', 'WhatsApp', 'Facebook', 'YouTube', 'X', 'Reddit', 'Netflix'];

interface AppGridProps {
  selected: string[];
  max?: number;
  onChange: (apps: string[]) => void;
  onFull?: () => void;
}

export function AppGrid({ selected, max, onChange, onFull }: AppGridProps) {
  const toggle = (app: string) => {
    if (selected.includes(app)) return onChange(selected.filter((a) => a !== app));
    if (max === undefined || selected.length < max) return onChange([...selected, app]);
    if (onFull) return onFull();
    onChange([...selected.slice(selected.length - max + 1), app]);
  };
  return (
    <View style={styles.grid}>
      {COMMON_APPS.map((app) => {
        const on = selected.includes(app);
        return (
          <Pressable
            key={app}
            testID={`app-${app}`}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            accessibilityLabel={app}
            onPress={() => {
              tapHaptic();
              toggle(app);
            }}
            style={[styles.cell, on && styles.cellOn]}
          >
            <AppTile app={app} size={52} />
            <Txt variant="label" style={{ color: on ? night.white : night.muted }}>
              {app}
            </Txt>
            <View style={[styles.check, on && styles.checkOn]}>{on ? <Icon name="check" color="lagoon" size={12} /> : null}</View>
          </Pressable>
        );
      })}
    </View>
  );
}

function Segment<T extends number>({
  values,
  value,
  label,
  locked,
  onPick,
}: {
  values: readonly T[];
  value: T;
  label: (v: T) => string;
  locked?: (v: T) => boolean;
  onPick: (v: T) => void;
}) {
  return (
    <View style={styles.segment}>
      {values.map((v) => {
        const on = v === value;
        const lock = locked?.(v) ?? false;
        return (
          <Pressable
            key={v}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            onPress={() => {
              tapHaptic();
              onPick(v);
            }}
            style={[styles.segItem, on && styles.segOn]}
          >
            {lock ? <Icon name="lock" color="lagoonMuted" size={14} /> : null}
            <Txt variant="label" style={{ color: on ? colors.lagoonEdge : night.muted }}>
              {label(v)}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

interface RulesProps {
  app: string;
  questions: QuestionCount;
  minutes: UnlockMinutes;
  pro: boolean;
  onQuestions: (q: QuestionCount) => void;
  onMinutes: (m: UnlockMinutes) => void;
  onLocked: () => void;
}

export function RuleSummary({ app, questions, minutes }: { app: string; questions: number; minutes: number }) {
  return (
    <NightCard glow style={styles.summary}>
      <View style={styles.summaryRow}>
        <View style={styles.summaryCol}>
          <Txt style={[nightType.big, { color: night.white }]}>{String(questions)}</Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            {questions === 1 ? 'SAT question' : 'SAT questions'}
          </Txt>
        </View>
        <View style={styles.arrow}>
          <Icon name="chevron" color="mint" size={28} />
        </View>
        <View style={styles.summaryCol}>
          <Txt style={[nightType.big, { color: colors.mint }]}>{String(minutes)}</Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            {`minutes of ${app}`}
          </Txt>
        </View>
      </View>
      <Txt variant="caption" align="center" style={{ color: night.faint }}>
        On SAT pace? Up to 5 bonus minutes.
      </Txt>
    </NightCard>
  );
}

export function NightRules({ app, questions, minutes, pro, onQuestions, onMinutes, onLocked }: RulesProps) {
  return (
    <View style={styles.rules}>
      <RuleSummary app={app} questions={questions} minutes={minutes} />
      <View style={styles.group}>
        <Txt variant="h3" style={{ color: night.white }}>
          Questions per unlock
        </Txt>
        <Segment values={QUESTION_COUNTS} value={questions} label={(q) => String(q)} onPick={onQuestions} />
        <Txt variant="small" style={{ color: night.faint }}>
          About 95 seconds each, the Digital SAT pace.
        </Txt>
      </View>
      <View style={styles.group}>
        <View style={styles.titleRow}>
          <Txt variant="h3" style={{ color: night.white }}>
            Minutes per unlock
          </Txt>
          {!pro ? (
            <View style={styles.pro}>
              <Txt variant="captionStrong" color="amberText">
                PRO
              </Txt>
            </View>
          ) : null}
        </View>
        <Segment
          values={UNLOCK_MINUTES}
          value={minutes}
          label={(m) => `${m} min`}
          locked={(m) => !pro && m !== FREE_UNLOCK_MINUTES}
          onPick={(m) => (!pro && m !== FREE_UNLOCK_MINUTES ? onLocked() : onMinutes(m))}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  cell: {
    width: '31.5%',
    flexGrow: 1,
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: radii.option,
    backgroundColor: night.raised,
    borderWidth: 1.5,
    borderColor: night.line,
    borderBottomWidth: layout.edge,
    borderBottomColor: night.raisedEdge,
  },
  cellOn: { borderColor: colors.mint, borderBottomColor: night.mintEdge, backgroundColor: night.raisedPressed },
  check: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 20,
    height: 20,
    borderRadius: radii.chip,
    borderWidth: 1.5,
    borderColor: night.faint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.mint, borderColor: colors.mint },
  rules: { gap: spacing.xxl },
  group: { gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  pro: { backgroundColor: colors.amberSoft, borderRadius: radii.chip, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  segment: {
    flexDirection: 'row',
    padding: spacing.xs,
    gap: spacing.xs,
    borderRadius: radii.option,
    backgroundColor: night.bgDeep,
    borderWidth: 1,
    borderColor: night.line,
  },
  segItem: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.input,
  },
  segOn: { backgroundColor: colors.mint },
  summary: { gap: spacing.md },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  summaryCol: { alignItems: 'center' },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: radii.chip,
    backgroundColor: night.glowSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
