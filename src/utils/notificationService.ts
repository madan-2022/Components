// utils/notificationService.ts
import messaging from '@react-native-firebase/messaging';
import { Alert, Platform } from 'react-native';

class NotificationService {
  private static instance: NotificationService;
  private onMessageCallback: ((msg: any) => void) | null = null;

  private constructor() {}

  // Singleton pattern
  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  // ✅ Initialize push notifications
  public async init(onMessage?: (msg: any) => void) {
    this.onMessageCallback = onMessage || null;

    // Request permission
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Notification permission granted ✅');

      // Get FCM token
      const token = await messaging().getToken();
      console.log('FCM Token:', token);

      // Listen for token refresh
      messaging().onTokenRefresh(newToken => {
        console.log('New FCM Token:', newToken);
      });

      // Listen for messages in foreground
      messaging().onMessage(async remoteMessage => {
        console.log('Foreground notification:', remoteMessage);
        if (this.onMessageCallback) {
          this.onMessageCallback(remoteMessage);
        } else {
          Alert.alert(
            remoteMessage.notification?.title || 'New Notification',
            remoteMessage.notification?.body || ''
          );
        }
      });

      // Handle background/quit notifications
      messaging().setBackgroundMessageHandler(async remoteMessage => {
        console.log('Background notification:', remoteMessage);
      });
    } else {
      console.log('Notification permission denied ❌');
    }
  }

  // ✅ Get current FCM token (useful if you want to send it to your backend)
  public async getToken(): Promise<string | null> {
    try {
      return await messaging().getToken();
    } catch (e) {
      console.error('Error getting FCM token:', e);
      return null;
    }
  }
}

export default NotificationService.getInstance();
