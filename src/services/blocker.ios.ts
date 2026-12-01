import {
  addPendingUnlockListener,
  checkAndClearPendingUnlock,
  getBlockConfiguration,
  getPermissionStatus,
  presentFamilyActivityPicker,
  relockApps,
  requestPermissions,
  setBlockConfiguration,
  temporaryUnlock,
} from 'expo-app-blocker';
import type { PickResult } from './blockerCommon';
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

export async function pickBlockedApps(maxApps?: number): Promise<PickResult> {
  if (!canBlock) return { kind: 'cancelled' };
  try {
    const items = (await presentFamilyActivityPicker()).filter((i) => i.type === 'app' || i.type === 'category');
    const onlyApps = items.every((i) => i.type === 'app');
    if (maxApps !== undefined && (items.length > maxApps || !onlyApps)) return { kind: 'over', count: items.length };
    await setBlockConfiguration({ blockedItems: items, isActive: items.length > 0 });
    return { kind: 'saved', count: items.length };
  } catch {
    return { kind: 'cancelled' };
  }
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
