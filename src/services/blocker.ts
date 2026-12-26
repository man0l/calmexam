import type { LockedItem } from './blockerCommon';

export const canBlock = false;

export async function requestBlockAccess(): Promise<boolean> {
  return false;
}

export async function hasBlockAccess(): Promise<boolean> {
  return false;
}

export async function saveLockedApps(_items: LockedItem[]): Promise<boolean> {
  return false;
}

export function lockedItems(): LockedItem[] {
  return [];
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
