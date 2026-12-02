import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { addDays, formatShort, fromKey, todayKey } from './dates';
import { DEFAULT_TRIAL_DAYS } from './purchaseCommon';

const TRIAL_REMINDER_ID = 'calmlock.trial-reminder';
const REMINDER_DAYS_BEFORE = 2;
const REMINDER_HOUR = 18;
const STORE = Platform.OS === 'android' ? 'Google Play' : 'App Store';

export async function requestNotifications(): Promise<boolean> {
  try {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    if (!current.canAskAgain) return false;
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

export async function scheduleTrialReminder(price: string, period: string): Promise<void> {
  const start = todayKey();
  const at = fromKey(addDays(start, DEFAULT_TRIAL_DAYS - REMINDER_DAYS_BEFORE));
  at.setHours(REMINDER_HOUR, 0, 0, 0);
  try {
    if (!(await requestNotifications())) return;
    await Notifications.cancelScheduledNotificationAsync(TRIAL_REMINDER_ID);
    await Notifications.scheduleNotificationAsync({
      identifier: TRIAL_REMINDER_ID,
      content: {
        title: `Your free week ends in ${REMINDER_DAYS_BEFORE} days`,
        body: `On ${formatShort(addDays(start, DEFAULT_TRIAL_DAYS))} it becomes ${price} a ${period}. To stop it, cancel in ${STORE} settings before then.`,
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at },
    });
  } catch {}
}

export async function cancelTrialReminder(): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(TRIAL_REMINDER_ID);
  } catch {}
}
