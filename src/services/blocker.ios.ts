import type { LockedItem } from './blockerCommon';
import { isLock } from './variant';

const native = isLock ? (require('expo-app-blocker') as typeof import('expo-app-blocker')) : null;

export const canBlock = native !== null;

export async function requestBlockAccess(): Promise<boolean> {
  if (!native) return false;
  try {
    return (await native.requestPermissions()).allGranted;
  } catch {
    return false;
  }
}

export async function hasBlockAccess(): Promise<boolean> {
  if (!native) return false;
  try {
    return (await native.getPermissionStatus()).allGranted;
  } catch {
    return false;
  }
}

export async function saveLockedApps(items: LockedItem[]): Promise<boolean> {
  if (!native) return false;
  try {
    await native.setBlockConfiguration({ blockedItems: items, isActive: items.length > 0 });
    return true;
  } catch {
    return false;
  }
}

export function lockedItems(): LockedItem[] {
  if (!native) return [];
  return (native.getBlockConfiguration()?.blockedItems ?? []).filter((i) => i.type === 'app' || i.type === 'category');
}

export function blockedCount(): number {
  if (!native) return 0;
  return native.getBlockConfiguration()?.blockedItems.length ?? 0;
}

export async function unlockFor(minutes: number): Promise<void> {
  if (!native || blockedCount() === 0) return;
  try {
    await native.temporaryUnlock(minutes);
  } catch {}
}

export async function relockNow(): Promise<void> {
  if (!native) return;
  try {
    await native.relockApps();
  } catch {}
}

export function takeShieldTap(): boolean {
  if (!native) return false;
  return native.checkAndClearPendingUnlock();
}

export function onShieldTap(handler: () => void): () => void {
  if (!native) return () => {};
  const sub = native.addPendingUnlockListener(handler);
  return () => sub?.remove();
}
