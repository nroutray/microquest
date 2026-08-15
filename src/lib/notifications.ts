import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const REMINDER_CHANNEL_ID = 'microquest-reminders';

/** Local notifications only — no push tokens, so nothing leaves the device. */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const supported = Platform.OS === 'android' || Platform.OS === 'ios';

export async function setupNotifications(): Promise<void> {
  if (!supported) return;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
      name: 'Task reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 220, 120, 220],
      lightColor: '#F5C542',
    });
  }
}

export async function ensurePermission(): Promise<boolean> {
  if (!supported) return false;
  await setupNotifications();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

/** Returns the scheduled notification id, or null when it could not be scheduled. */
export async function scheduleReminder(
  title: string,
  dueAt: number
): Promise<string | null> {
  if (!supported) return null;
  if (dueAt <= Date.now() + 1000) return null;

  const granted = await ensurePermission();
  if (!granted) return null;

  try {
    return await Notifications.scheduleNotificationAsync({
      content: {
        title: 'MicroQuest reminder',
        body: title,
        sound: true,
        ...(Platform.OS === 'android' ? { channelId: REMINDER_CHANNEL_ID } : null),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(dueAt),
        ...(Platform.OS === 'android' ? { channelId: REMINDER_CHANNEL_ID } : null),
      },
    });
  } catch {
    return null;
  }
}

export async function cancelReminder(notificationId: string | null): Promise<void> {
  if (!supported || !notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {
    // Already fired or cancelled — nothing to clean up.
  }
}

export const notificationsSupported = supported;
