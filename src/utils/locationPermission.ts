import { PermissionsAndroid, Alert, Linking, Platform } from 'react-native';

// Permission types enum for better type safety
export enum PermissionType {
  CAMERA = 'camera',
  LOCATION = 'location',
  LOCATION_FINE = 'location_fine',
  LOCATION_COARSE = 'location_coarse',
  MICROPHONE = 'microphone',
  READ_EXTERNAL_STORAGE = 'read_external_storage',
  WRITE_EXTERNAL_STORAGE = 'write_external_storage',
  READ_CONTACTS = 'read_contacts',
  WRITE_CONTACTS = 'write_contacts',
  CALL_PHONE = 'call_phone',
  READ_PHONE_STATE = 'read_phone_state',
  SEND_SMS = 'send_sms',
  RECEIVE_SMS = 'receive_sms',
  READ_SMS = 'read_sms',
  RECORD_AUDIO = 'record_audio',
  ACCESS_NOTIFICATION_POLICY = 'access_notification_policy',
  BODY_SENSORS = 'body_sensors',
  READ_CALENDAR = 'read_calendar',
  WRITE_CALENDAR = 'write_calendar',
}

// Permission status enum
export enum PermissionStatus {
  GRANTED = 'granted',
  DENIED = 'denied',
  NEVER_ASK_AGAIN = 'never_ask_again',
  UNAVAILABLE = 'unavailable',
}

// Permission mapping for Android
const PERMISSION_MAP = {
  [PermissionType.CAMERA]: PermissionsAndroid.PERMISSIONS.CAMERA,
  [PermissionType.LOCATION]: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  [PermissionType.LOCATION_FINE]: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  [PermissionType.LOCATION_COARSE]: PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
  [PermissionType.MICROPHONE]: PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  [PermissionType.READ_EXTERNAL_STORAGE]: PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
  [PermissionType.WRITE_EXTERNAL_STORAGE]: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  [PermissionType.READ_CONTACTS]: PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
  [PermissionType.WRITE_CONTACTS]: PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
  [PermissionType.CALL_PHONE]: PermissionsAndroid.PERMISSIONS.CALL_PHONE,
  [PermissionType.READ_PHONE_STATE]: PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
  [PermissionType.SEND_SMS]: PermissionsAndroid.PERMISSIONS.SEND_SMS,
  [PermissionType.RECEIVE_SMS]: PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
  [PermissionType.READ_SMS]: PermissionsAndroid.PERMISSIONS.READ_SMS,
  [PermissionType.RECORD_AUDIO]: PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  [PermissionType.ACCESS_NOTIFICATION_POLICY]: PermissionsAndroid.PERMISSIONS.ACCESS_NOTIFICATION_POLICY,
  [PermissionType.BODY_SENSORS]: PermissionsAndroid.PERMISSIONS.BODY_SENSORS,
  [PermissionType.READ_CALENDAR]: PermissionsAndroid.PERMISSIONS.READ_CALENDAR,
  [PermissionType.WRITE_CALENDAR]: PermissionsAndroid.PERMISSIONS.WRITE_CALENDAR,
};

// Permission titles and messages
const PERMISSION_MESSAGES = {
  [PermissionType.CAMERA]: {
    title: 'Camera Permission',
    message: 'This app needs access to your camera to take photos and videos.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.LOCATION]: {
    title: 'Location Permission',
    message: 'This app needs access to your location to provide location-based services.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.LOCATION_FINE]: {
    title: 'Fine Location Permission',
    message: 'This app needs access to your precise location.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.LOCATION_COARSE]: {
    title: 'Coarse Location Permission',
    message: 'This app needs access to your approximate location.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.MICROPHONE]: {
    title: 'Microphone Permission',
    message: 'This app needs access to your microphone to record audio.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.READ_EXTERNAL_STORAGE]: {
    title: 'Storage Permission',
    message: 'This app needs access to read files from your storage.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.WRITE_EXTERNAL_STORAGE]: {
    title: 'Storage Permission',
    message: 'This app needs access to write files to your storage.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.READ_CONTACTS]: {
    title: 'Contacts Permission',
    message: 'This app needs access to read your contacts.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.WRITE_CONTACTS]: {
    title: 'Contacts Permission',
    message: 'This app needs access to modify your contacts.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.CALL_PHONE]: {
    title: 'Phone Permission',
    message: 'This app needs permission to make phone calls.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.READ_PHONE_STATE]: {
    title: 'Phone State Permission',
    message: 'This app needs access to read phone state information.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.SEND_SMS]: {
    title: 'SMS Permission',
    message: 'This app needs permission to send SMS messages.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.RECEIVE_SMS]: {
    title: 'SMS Permission',
    message: 'This app needs permission to receive SMS messages.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.READ_SMS]: {
    title: 'SMS Permission',
    message: 'This app needs permission to read SMS messages.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.RECORD_AUDIO]: {
    title: 'Audio Recording Permission',
    message: 'This app needs permission to record audio.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.ACCESS_NOTIFICATION_POLICY]: {
    title: 'Notification Policy Permission',
    message: 'This app needs access to notification policy settings.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.BODY_SENSORS]: {
    title: 'Body Sensors Permission',
    message: 'This app needs access to body sensors like heart rate monitor.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.READ_CALENDAR]: {
    title: 'Calendar Permission',
    message: 'This app needs access to read your calendar events.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
  [PermissionType.WRITE_CALENDAR]: {
    title: 'Calendar Permission',
    message: 'This app needs access to modify your calendar events.',
    buttonPositive: 'Grant',
    buttonNegative: 'Cancel',
  },
};

// Check if a single permission is granted
export const checkPermission = async (permissionType: PermissionType): Promise<PermissionStatus> => {
  if (Platform.OS !== 'android') {
    return PermissionStatus.UNAVAILABLE;
  }

  const permission = PERMISSION_MAP[permissionType];
  if (!permission) {
    return PermissionStatus.UNAVAILABLE;
  }

  try {
    const result = await PermissionsAndroid.check(permission);
    return result ? PermissionStatus.GRANTED : PermissionStatus.DENIED;
  } catch (error) {
    console.error('Error checking permission:', error);
    return PermissionStatus.UNAVAILABLE;
  }
};

// Request a single permission
export const requestPermission = async (
  permissionType: PermissionType,
  customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>
): Promise<PermissionStatus> => {
  if (Platform.OS !== 'android') {
    return PermissionStatus.UNAVAILABLE;
  }

  const permission = PERMISSION_MAP[permissionType];
  if (!permission) {
    return PermissionStatus.UNAVAILABLE;
  }

  // Check if already granted
  const currentStatus = await checkPermission(permissionType);
  if (currentStatus === PermissionStatus.GRANTED) {
    return PermissionStatus.GRANTED;
  }

  try {
    const message = { ...PERMISSION_MESSAGES[permissionType], ...customMessage };
    const result = await PermissionsAndroid.request(permission, message);

    switch (result) {
      case PermissionsAndroid.RESULTS.GRANTED:
        return PermissionStatus.GRANTED;
      case PermissionsAndroid.RESULTS.DENIED:
        return PermissionStatus.DENIED;
      case PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN:
        return PermissionStatus.NEVER_ASK_AGAIN;
      default:
        return PermissionStatus.DENIED;
    }
  } catch (error) {
    console.error('Error requesting permission:', error);
    return PermissionStatus.DENIED;
  }
};

// Request multiple permissions at once
export const requestMultiplePermissions = async (
  permissions: PermissionType[]
): Promise<Record<PermissionType, PermissionStatus>> => {
  if (Platform.OS !== 'android') {
    const result: Record<PermissionType, PermissionStatus> = {};
    permissions.forEach(p => {
      result[p] = PermissionStatus.UNAVAILABLE;
    });
    return result;
  }

  const androidPermissions = permissions
    .map(p => PERMISSION_MAP[p])
    .filter(p => p !== undefined);

  if (androidPermissions.length === 0) {
    const result: Record<PermissionType, PermissionStatus> = {};
    permissions.forEach(p => {
      result[p] = PermissionStatus.UNAVAILABLE;
    });
    return result;
  }

  try {
    const results = await PermissionsAndroid.requestMultiple(androidPermissions);
    const statusMap: Record<PermissionType, PermissionStatus> = {};

    permissions.forEach(permissionType => {
      const androidPermission = PERMISSION_MAP[permissionType];
      if (androidPermission && results[androidPermission]) {
        switch (results[androidPermission]) {
          case PermissionsAndroid.RESULTS.GRANTED:
            statusMap[permissionType] = PermissionStatus.GRANTED;
            break;
          case PermissionsAndroid.RESULTS.DENIED:
            statusMap[permissionType] = PermissionStatus.DENIED;
            break;
          case PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN:
            statusMap[permissionType] = PermissionStatus.NEVER_ASK_AGAIN;
            break;
          default:
            statusMap[permissionType] = PermissionStatus.DENIED;
        }
      } else {
        statusMap[permissionType] = PermissionStatus.UNAVAILABLE;
      }
    });

    return statusMap;
  } catch (error) {
    console.error('Error requesting multiple permissions:', error);
    const result: Record<PermissionType, PermissionStatus> = {};
    permissions.forEach(p => {
      result[p] = PermissionStatus.DENIED;
    });
    return result;
  }
};

// Check multiple permissions at once
export const checkMultiplePermissions = async (
  permissions: PermissionType[]
): Promise<Record<PermissionType, PermissionStatus>> => {
  const results: Record<PermissionType, PermissionStatus> = {};

  for (const permission of permissions) {
    results[permission] = await checkPermission(permission);
  }

  return results;
};

// Show settings alert when permission is permanently denied
export const showSettingsAlert = (
  permissionType: PermissionType,
  customTitle?: string,
  customMessage?: string
) => {
  const defaultTitle = `${PERMISSION_MESSAGES[permissionType]?.title} Required`;
  const defaultMessage = 
    `${PERMISSION_MESSAGES[permissionType]?.message}\n\nPlease go to Settings to enable this permission manually.`;

  Alert.alert(
    customTitle || defaultTitle,
    customMessage || defaultMessage,
    [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Open Settings', 
        onPress: () => Linking.openSettings() 
      },
    ]
  );
};

// Utility functions for specific permissions

// Camera permission utilities
export const checkCameraPermission = () => checkPermission(PermissionType.CAMERA);
export const requestCameraPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.CAMERA, customMessage);

// Location permission utilities
export const checkLocationPermission = () => checkPermission(PermissionType.LOCATION);
export const requestLocationPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.LOCATION, customMessage);

export const checkFineLocationPermission = () => checkPermission(PermissionType.LOCATION_FINE);
export const requestFineLocationPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.LOCATION_FINE, customMessage);

export const checkCoarseLocationPermission = () => checkPermission(PermissionType.LOCATION_COARSE);
export const requestCoarseLocationPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.LOCATION_COARSE, customMessage);

// Microphone permission utilities
export const checkMicrophonePermission = () => checkPermission(PermissionType.MICROPHONE);
export const requestMicrophonePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.MICROPHONE, customMessage);

// Storage permission utilities
export const checkStorageReadPermission = () => checkPermission(PermissionType.READ_EXTERNAL_STORAGE);
export const requestStorageReadPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.READ_EXTERNAL_STORAGE, customMessage);

export const checkStorageWritePermission = () => checkPermission(PermissionType.WRITE_EXTERNAL_STORAGE);
export const requestStorageWritePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.WRITE_EXTERNAL_STORAGE, customMessage);

// Contacts permission utilities
export const checkContactsReadPermission = () => checkPermission(PermissionType.READ_CONTACTS);
export const requestContactsReadPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.READ_CONTACTS, customMessage);

export const checkContactsWritePermission = () => checkPermission(PermissionType.WRITE_CONTACTS);
export const requestContactsWritePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.WRITE_CONTACTS, customMessage);

// Phone permission utilities
export const checkCallPhonePermission = () => checkPermission(PermissionType.CALL_PHONE);
export const requestCallPhonePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.CALL_PHONE, customMessage);

export const checkPhoneStatePermission = () => checkPermission(PermissionType.READ_PHONE_STATE);
export const requestPhoneStatePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.READ_PHONE_STATE, customMessage);

// SMS permission utilities
export const checkSendSMSPermission = () => checkPermission(PermissionType.SEND_SMS);
export const requestSendSMSPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.SEND_SMS, customMessage);

export const checkReceiveSMSPermission = () => checkPermission(PermissionType.RECEIVE_SMS);
export const requestReceiveSMSPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.RECEIVE_SMS, customMessage);

export const checkReadSMSPermission = () => checkPermission(PermissionType.READ_SMS);
export const requestReadSMSPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.READ_SMS, customMessage);

// Calendar permission utilities
export const checkCalendarReadPermission = () => checkPermission(PermissionType.READ_CALENDAR);
export const requestCalendarReadPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.READ_CALENDAR, customMessage);

export const checkCalendarWritePermission = () => checkPermission(PermissionType.WRITE_CALENDAR);
export const requestCalendarWritePermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.WRITE_CALENDAR, customMessage);

// Body sensors permission utilities
export const checkBodySensorsPermission = () => checkPermission(PermissionType.BODY_SENSORS);
export const requestBodySensorsPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.BODY_SENSORS, customMessage);

// Notification policy permission utilities
export const checkNotificationPolicyPermission = () => checkPermission(PermissionType.ACCESS_NOTIFICATION_POLICY);
export const requestNotificationPolicyPermission = (customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>) => 
  requestPermission(PermissionType.ACCESS_NOTIFICATION_POLICY, customMessage);

// Helper function to handle permission with automatic settings alert
export const handlePermissionWithSettings = async (
  permissionType: PermissionType,
  customMessage?: Partial<typeof PERMISSION_MESSAGES[PermissionType]>,
  onGranted?: () => void,
  onDenied?: () => void
): Promise<PermissionStatus> => {
  const status = await requestPermission(permissionType, customMessage);
  
  switch (status) {
    case PermissionStatus.GRANTED:
      onGranted?.();
      break;
    case PermissionStatus.NEVER_ASK_AGAIN:
      showSettingsAlert(permissionType);
      onDenied?.();
      break;
    case PermissionStatus.DENIED:
      onDenied?.();
      break;
  }
  
  return status;
};

// Export everything for easy access
export default {
  PermissionType,
  PermissionStatus,
  checkPermission,
  requestPermission,
  requestMultiplePermissions,
  checkMultiplePermissions,
  showSettingsAlert,
  handlePermissionWithSettings,
  // Camera
  checkCameraPermission,
  requestCameraPermission,
  // Location
  checkLocationPermission,
  requestLocationPermission,
  checkFineLocationPermission,
  requestFineLocationPermission,
  checkCoarseLocationPermission,
  requestCoarseLocationPermission,
  // Microphone
  checkMicrophonePermission,
  requestMicrophonePermission,
  // Storage
  checkStorageReadPermission,
  requestStorageReadPermission,
  checkStorageWritePermission,
  requestStorageWritePermission,
  // Contacts
  checkContactsReadPermission,
  requestContactsReadPermission,
  checkContactsWritePermission,
  requestContactsWritePermission,
  // Phone
  checkCallPhonePermission,
  requestCallPhonePermission,
  checkPhoneStatePermission,
  requestPhoneStatePermission,
  // SMS
  checkSendSMSPermission,
  requestSendSMSPermission,
  checkReceiveSMSPermission,
  requestReceiveSMSPermission,
  checkReadSMSPermission,
  requestReadSMSPermission,
  // Calendar
  checkCalendarReadPermission,
  requestCalendarReadPermission,
  checkCalendarWritePermission,
  requestCalendarWritePermission,
  // Body Sensors
  checkBodySensorsPermission,
  requestBodySensorsPermission,
  // Notification Policy
  checkNotificationPolicyPermission,
  requestNotificationPolicyPermission,
};