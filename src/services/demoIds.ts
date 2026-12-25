import { appTiles } from '../theme';

export const ONBOARDING_DEMO_IDS = [
  'onboarding',
  'exam',
  'date',
  'placement',
  'plan',
  'lock-welcome',
  'lock-who',
  'lock-hours',
  'lock-goal',
  'lock-mirror',
  'lock-how',
  'lock-try',
  'lock-permission',
  'lock-apps',
  'lock-rules',
] as const;
export const APP_DEMO_IDS = [
  '1',
  'today',
  'practice',
  'progress',
  'settings',
  'answer',
  'explain',
  'paywall',
  'unlock',
  'unlock-wrong',
  'unlock-result',
  'unlock-steady',
  'emergency',
  'lock-paused',
  'lock-plan',
] as const;

export type DemoId = (typeof ONBOARDING_DEMO_IDS)[number] | (typeof APP_DEMO_IDS)[number];

export const DEFAULT_DEMO_APP = 'Instagram';

export interface DemoConfig {
  id: DemoId;
  app: string;
  onboarding: boolean;
}

export function parseDemo(value: string | null, requestedApp: string | null = null): DemoConfig | null {
  if (!value) return null;
  const app = requestedApp && Object.keys(appTiles).includes(requestedApp) ? requestedApp : DEFAULT_DEMO_APP;
  if ((ONBOARDING_DEMO_IDS as readonly string[]).includes(value)) return { id: value as DemoId, app, onboarding: true };
  if ((APP_DEMO_IDS as readonly string[]).includes(value)) return { id: value as DemoId, app, onboarding: false };
  return null;
}
