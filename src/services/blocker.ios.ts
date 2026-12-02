import {
  addPendingUnlockListener,
  checkAndClearPendingUnlock,
  getBlockConfiguration,
  getPermissionStatus,
  relockApps,
  requestPermissions,
  setBlockConfiguration,
  temporaryUnlock,
} from 'expo-app-blocker';
import type { LockedItem } from './blockerCommon';
import { isLock } from './variant';

export const canBlock = isLock;

export async function requestScreenTime(): Promise<boolean> {
  if (!canBlock) return false;
  try {
    return (await requestPermissions()).allGranted;
  } catch {
    return false;
  }
}

export async function hasScreenTime(): Promise<boolean> {
  if (!canBlock) return false;
  try {
    return (await getPermissionStatus()).allGranted;
  } catch {
    return false;
  }
}

export async function saveLockedApps(items: LockedItem[]): Promise<boolean> {
  if (!canBlock) return false;
  try {
    await setBlockConfiguration({ blockedItems: items, isActive: items.length > 0 });
    return true;
  } catch {
    return false;
  }
}

export function lockedItems(): LockedItem[] {
  if (!canBlock) return [];
  return (getBlockConfiguration()?.blockedItems ?? []).filter((i) => i.type === 'app' || i.type === 'category');
}

export function blockedCount(): number {
  if (!canBlock) return 0;
  return getBlockConfiguration()?.blockedItems.length ?? 0;
}

export async function unlockFor(minutes: number): Promise<void> {
  if (!canBlock || blockedCount() === 0) return;
  try {
    await temporaryUnlock(minutes);
  } catch {}
}

export async function relockNow(): Promise<void> {
  if (!canBlock) return;
  try {
    await relockApps();
  } catch {}
}

export function takeShieldTap(): boolean {
  if (!canBlock) return false;
  return checkAndClearPendingUnlock();
}

export function onShieldTap(handler: () => void): () => void {
  if (!canBlock) return () => {};
  const sub = addPendingUnlockListener(handler);
  return () => sub?.remove();
}
