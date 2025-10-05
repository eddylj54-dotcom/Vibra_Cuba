import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotificationsAsync() {
  if (Platform.OS === 'web') {
    console.log('Push notifications are not supported on web');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Failed to get push token for push notification!');
    return null;
  }

  return finalStatus;
}

export async function scheduleLiveNotification(streamerName: string, streamTitle: string) {
  if (Platform.OS === 'web') {
    console.log('Notifications not supported on web');
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `${streamerName} está en vivo! 🔴`,
      body: streamTitle,
      data: { type: 'live_stream', streamerName },
    },
    trigger: null,
  });
}

export async function subscribeToStreamer(streamerId: string) {
  console.log(`Subscribed to notifications for streamer: ${streamerId}`);
}

export async function unsubscribeFromStreamer(streamerId: string) {
  console.log(`Unsubscribed from notifications for streamer: ${streamerId}`);
}