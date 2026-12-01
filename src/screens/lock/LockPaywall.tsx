import { useEffect, useState } from 'react';
import { BackHandler, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Icon, type IconName } from '../../components/Icon';
import { Txt } from '../../components/Txt';
import { addDays, formatShort, todayKey } from '../../services/dates';
import { PRIVACY_URL, TERMS_URL } from '../../services/legal';
import { scheduleTrialReminder } from '../../services/notify';
import { perMonthLabel, TRIAL_DAYS } from '../../services/purchaseCommon';
import { FREE_UNLOCK_MINUTES } from '../../services/unlock';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { colors, layout, night, radii, spacing } from '../../theme';
import type { PlanId, PlanOption } from '../../types';
import { NightButton, NightShell, NightTop } from './ui/Night';
import { Stone } from './ui/Stone';

const STORE = Platform.select({ ios: 'App Store', android: 'Google Play', default: 'app store' });
const LAST_FREE_DAY = TRIAL_DAYS - 2;

function savings(plans: PlanOption[]): number | null {
  const annual = plans.find((p) => p.id === 'annual');
  const monthly = plans.find((p) => p.id === 'monthly');
  if (!annual || !monthly || monthly.price <= 0) return null;
  const pct = Math.round((1 - annual.price / (monthly.price * 12)) * 100);
  return pct > 0 ? pct : null;
}

function steps(plan: PlanOption, app: string): { icon: IconName; title: string; body: string }[] {
  const today = todayKey();
  return [
    { icon: 'lock', title: 'Today', body: `Lock ${app} and every other app that pulls you in. Pick 5, 10 or 15 minutes per unlock.` },
    { icon: 'calendar', title: formatShort(addDays(today, LAST_FREE_DAY)), body: `Still free. Cancel in ${STORE} settings in two taps.` },
    {
      icon: 'card',
      title: formatShort(addDays(today, TRIAL_DAYS)),
      body: `You pay ${plan.priceString} a ${plan.id === 'annual' ? 'year' : 'month'}, unless you cancel before.`,
    },
  ];
}

export function LockPaywall() {
  const { plans, subscribe, restore, dismissPaywall, purchasing, message } = useSubscription();
  const { state } = useUnlock();
  const [selected, setSelected] = useState<PlanId>('annual');
  const app = state.blockedApps[0] ?? 'Instagram';

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      dismissPaywall();
      return true;
    });
    return () => sub.remove();
  }, [dismissPaywall]);

  const current = plans.find((p) => p.id === selected) ?? plans[0];
  const save = savings(plans);
  const start = async () => {
    if (await subscribe(selected)) scheduleTrialReminder(current.priceString, selected === 'annual' ? 'year' : 'month');
  };

  return (
    <NightShell
      glow="top"
      header={
        <NightTop
          onBack={dismissPaywall}
          icon="close"
          right={
            <Pressable testID="paywall-restore" accessibilityRole="button" onPress={restore} hitSlop={10} style={styles.restore}>
              <Txt variant="label" style={{ color: night.faint }}>
                Restore
              </Txt>
            </Pressable>
          }
        />
      }
      footer={
        <View style={styles.footer}>
          <View style={styles.noPay}>
            <Icon name="check" color="mint" size={layout.iconSmall} />
            <Txt variant="label" style={{ color: night.white }}>
              No payment due now
            </Txt>
          </View>
          <NightButton testID="paywall-subscribe" label="Start my free week" onPress={start} />
          <Txt variant="caption" align="center" style={{ color: night.faint }}>
            {`${TRIAL_DAYS} days free, then ${current.priceString} a ${selected === 'annual' ? 'year' : 'month'}. Cancel anytime.`}
          </Txt>
        </View>
      }
    >
      <View style={styles.head}>
        <Stone size={96} glow={0.9} ripples={2} locked />
        <Txt variant="title" align="center" style={{ color: night.white }}>
          Your first week is free
        </Txt>
        <Txt variant="body" align="center" style={{ color: night.muted }}>
          Lock the feed. Earn it back with SAT Math.
        </Txt>
      </View>

      <View style={styles.timeline}>
        {steps(current, app).map((t, i, all) => (
          <View key={t.icon} style={styles.tlRow}>
            <View style={styles.tlRail}>
              <View style={[styles.tlIcon, i === 0 && styles.tlIconOn]}>
                <Icon name={t.icon} color={i === 0 ? 'lagoon' : 'mint'} size={layout.iconSmall} />
              </View>
              {i < all.length - 1 ? <View style={[styles.tlLine, i === 0 && styles.tlLineOn]} /> : null}
            </View>
            <View style={styles.tlText}>
              <Txt variant="bodyStrong" style={{ color: night.white }}>
                {t.title}
              </Txt>
              <Txt variant="small" style={{ color: night.muted }}>
                {t.body}
              </Txt>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.plans}>
        {plans.map((p) => {
          const on = p.id === selected;
          const annual = p.id === 'annual';
          return (
            <Pressable
              key={p.id}
              testID={`plan-${p.id}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => setSelected(p.id)}
              style={[styles.plan, on && styles.planOn]}
            >
              {annual && save ? (
                <View style={styles.badge}>
                  <Txt variant="captionStrong" color="amberText">
                    {`SAVE ${save}%`}
                  </Txt>
                </View>
              ) : null}
              <View style={styles.planTop}>
                <Txt variant="label" style={{ color: night.muted }}>
                  {annual ? 'Yearly' : 'Monthly'}
                </Txt>
                <View style={[styles.radio, on && styles.radioOn]}>{on ? <Icon name="check" color="lagoon" size={12} /> : null}</View>
              </View>
              <Txt variant="h2" style={{ color: night.white }}>
                {p.priceString}
              </Txt>
              <Txt variant="caption" style={{ color: night.faint }}>
                {annual ? (perMonthLabel(p) ?? 'per year') : 'per month'}
              </Txt>
            </Pressable>
          );
        })}
      </View>

      <Txt variant="caption" align="center" style={[styles.note, { color: night.faint }]}>
        {`Not now? CalmLock stays free for one app at ${FREE_UNLOCK_MINUTES} minutes.`}
      </Txt>
      {message ? (
        <Txt variant="small" align="center" style={[styles.note, { color: night.muted }]}>
          {message}
        </Txt>
      ) : null}
      <View style={[styles.links, styles.legal]}>
        <Pressable onPress={() => Linking.openURL(TERMS_URL)} accessibilityRole="link" style={styles.link}>
          <Txt variant="caption" style={{ color: night.muted }}>
            Terms
          </Txt>
        </Pressable>
        <Pressable onPress={() => Linking.openURL(PRIVACY_URL)} accessibilityRole="link" style={styles.link}>
          <Txt variant="caption" style={{ color: night.muted }}>
            Privacy
          </Txt>
        </Pressable>
      </View>
      {purchasing ? (
        <Txt variant="small" align="center" style={[styles.note, { color: night.muted }]}>
          Talking to the store…
        </Txt>
      ) : null}
    </NightShell>
  );
}

const styles = StyleSheet.create({
  restore: { minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.sm },
  head: { alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xl },
  timeline: { marginBottom: spacing.lg },
  tlRow: { flexDirection: 'row', gap: spacing.md },
  tlRail: { alignItems: 'center', width: 36 },
  tlIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.chip,
    backgroundColor: night.raised,
    borderWidth: 1,
    borderColor: night.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tlIconOn: { backgroundColor: colors.mint, borderColor: colors.mint },
  tlLine: { flex: 1, width: 3, backgroundColor: night.line, minHeight: spacing.md },
  tlLineOn: { backgroundColor: colors.mint },
  tlText: { flex: 1, paddingBottom: spacing.lg, gap: 2 },
  plans: { flexDirection: 'row', gap: spacing.sm },
  plan: {
    flex: 1,
    gap: 2,
    padding: spacing.lg,
    paddingTop: spacing.xl,
    borderRadius: radii.option,
    backgroundColor: night.raised,
    borderWidth: 2,
    borderColor: night.line,
    borderBottomWidth: layout.edge,
    borderBottomColor: night.raisedEdge,
  },
  planOn: { borderColor: colors.mint, borderBottomColor: night.mintEdge, backgroundColor: night.raisedPressed },
  planTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: {
    position: 'absolute',
    top: -12,
    left: spacing.lg,
    backgroundColor: colors.amberSoft,
    borderRadius: radii.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: radii.chip,
    borderWidth: 2,
    borderColor: night.faint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { backgroundColor: colors.mint, borderColor: colors.mint },
  note: { marginTop: spacing.lg },
  legal: { marginTop: spacing.sm },
  footer: { gap: spacing.sm },
  noPay: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  links: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
  link: { minHeight: 44, minWidth: 44, paddingHorizontal: spacing.md, alignItems: 'center', justifyContent: 'center' },
});
