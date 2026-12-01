import type { PlanId, PlanOption } from '../types';
import { isLock } from './variant';

export const ENTITLEMENT_ID = 'pro';
export const TRIAL_DAYS = 7;

const EXAM_PLANS: PlanOption[] = [
  { id: 'annual', priceString: '$49.99', price: 49.99, currencyCode: 'USD' },
  { id: 'monthly', priceString: '$7.99', price: 7.99, currencyCode: 'USD' },
];

const LOCK_PLANS: PlanOption[] = [
  { id: 'annual', priceString: '$59.99', price: 59.99, currencyCode: 'USD' },
  { id: 'monthly', priceString: '$9.99', price: 9.99, currencyCode: 'USD' },
];

export const DEFAULT_PLANS: PlanOption[] = isLock ? LOCK_PLANS : EXAM_PLANS;

export const PACKAGE_TYPE: Record<PlanId, string> = {
  annual: 'ANNUAL',
  monthly: 'MONTHLY',
};

export interface PurchaseResult {
  pro: boolean;
  cancelled: boolean;
  error: string | null;
}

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
