import type { PlanId, PlanOption } from '../types';
import { isLock } from './variant';

export const ENTITLEMENT_ID = 'pro';
export const DEFAULT_TRIAL_DAYS = 7;

const EXAM_PLANS: PlanOption[] = [
  { id: 'annual', priceString: '$49.99', price: 49.99, currencyCode: 'USD', trialDays: DEFAULT_TRIAL_DAYS },
  { id: 'monthly', priceString: '$7.99', price: 7.99, currencyCode: 'USD', trialDays: DEFAULT_TRIAL_DAYS },
];

const LOCK_PLANS: PlanOption[] = [
  { id: 'annual', priceString: '$59.99', price: 59.99, currencyCode: 'USD', trialDays: DEFAULT_TRIAL_DAYS },
  { id: 'monthly', priceString: '$9.99', price: 9.99, currencyCode: 'USD', trialDays: DEFAULT_TRIAL_DAYS },
];

export const DEFAULT_PLANS: PlanOption[] = isLock ? LOCK_PLANS : EXAM_PLANS;

const UNIT_DAYS: Record<string, number> = { DAY: 1, WEEK: 7, MONTH: 30, YEAR: 365 };

export function periodDays(unit: string, count: number): number | null {
  const days = UNIT_DAYS[unit];
  return days && count > 0 ? days * count : null;
}

export const PACKAGE_TYPE: Record<PlanId, string> = {
  annual: 'ANNUAL',
  monthly: 'MONTHLY',
};

export interface PurchaseResult {
  pro: boolean;
  cancelled: boolean;
  error: string | null;
  pending?: boolean;
  errorCode?: string;
}

export const ATTRIBUTE_MAX = 500;

export function formatMoney(amount: number, currencyCode: string): string | null {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: currencyCode }).format(amount);
  } catch {
    return null;
  }
}

export function perMonthLabel(plan: PlanOption): string | null {
  if (plan.id !== 'annual') return null;
  const formatted = formatMoney(plan.price / 12, plan.currencyCode);
  return formatted ? `${formatted} / month` : null;
}

export type PaywallSource =
  | 'onboarding'
  | 'explain_limit'
  | 'today_topic'
  | 'today_plan'
  | 'settings'
  | 'demo'
  | 'lock_apps'
  | 'lock_home'
  | 'lock_rules';

export type PaywallOutcome =
  | 'viewed'
  | 'dismissed'
  | 'checkout_cancelled'
  | 'checkout_pending'
  | 'checkout_failed'
  | 'purchased';

export interface FunnelAttributes {
  app_variant?: string;
  onboarding_step?: string;
  paywall_source?: PaywallSource;
  paywall_outcome?: PaywallOutcome;
  paywall_plan?: PlanId;
  paywall_error?: string;
}
