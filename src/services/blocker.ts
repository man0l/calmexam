import type { PickResult } from './blockerCommon';

export const canBlock = false;

export async function requestScreenTime(): Promise<boolean> {
  return false;
}

export async function hasScreenTime(): Promise<boolean> {
  return false;
}

export async function pickBlockedApps(_maxApps?: number): Promise<PickResult> {
  return { kind: 'cancelled' };
}

export function blockedCount(): number {
  return 0;
}

export async function unlockFor(_minutes: number): Promise<void> {}

export async function relockNow(): Promise<void> {}

export function takeShieldTap(): boolean {
  return false;
}

export function onShieldTap(_handler: () => void): () => void {
  return () => {};
}
