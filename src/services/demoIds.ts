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

export const GENERIC_DEMO_APP = 'your app';

export interface DemoConfig {
  id: DemoId;
  app: string;
  seed?: number;
  onboarding: boolean;
}

function demoApp(requested: string | null): string {
  if (requested === 'none') return GENERIC_DEMO_APP;
  return requested && Object.keys(appTiles).includes(requested) ? requested : DEFAULT_DEMO_APP;
}

function demoSeed(requested: string | null): number | undefined {
  const n = requested === null ? NaN : Number(requested);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

export function parseDemo(value: string | null, requestedApp: string | null = null, requestedSeed: string | null = null): DemoConfig | null {
  if (!value) return null;
  const app = demoApp(requestedApp);
  const seed = demoSeed(requestedSeed);
  if ((ONBOARDING_DEMO_IDS as readonly string[]).includes(value)) return { id: value as DemoId, app, seed, onboarding: true };
  if ((APP_DEMO_IDS as readonly string[]).includes(value)) return { id: value as DemoId, app, seed, onboarding: false };
  return null;
}
