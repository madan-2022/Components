import React, { useState, useEffect } from 'react';
import { View, Button, Text, Alert, StyleSheet , Linking } from 'react-native';

// Import permission utilities - choose one of these import styles:

// Option 1: Import specific functions you need
import { 
  requestCameraPermission, 
  checkLocationPermission, 
  requestMultiplePermissions,
  handlePermissionWithSettings,
  PermissionType, 
  PermissionStatus ,
  requestLocationPermission,
  checkCameraPermission,
  requestStorageReadPermission,
  checkMicrophonePermission,
  requestMicrophonePermission,
  requestCallPhonePermission,
  checkContactsReadPermission,
  requestContactsReadPermission
} from '../utils/locationPermission';

// Option 2: Import everything as default
// import Permissions from './permissions';

// Option 3: Import all named exports
// import * as Permissions from './permissions';

const PermissionExamples: React.FC = () => {
  const [permissionStatus, setPermissionStatus] = useState<string>('');

  // ===============================================
  // 1. SIMPLE PERMISSION REQUEST EXAMPLES
  // ===============================================

  // Camera Permission
  const requestCamera = async () => {
    try {
      const status = await requestCameraPermission();
      
    
    } catch (error) {
      console.error('Error requesting camera permission:', error);
    }
  };

  // Location Permission with custom message
  const requestLocation = async () => {
    const customMessage = {
      title: 'Location Access Needed',
      message: 'We need your location to show nearby restaurants!',
      buttonPositive: 'Allow',
      buttonNegative: 'Not Now'
    };

    const status = await requestLocationPermission(customMessage);
    
    if (status === PermissionStatus.GRANTED) {
      setPermissionStatus('Location: Granted ✅');
      getCurrentLocation();
    } else {
      setPermissionStatus('Location: Not Granted ❌');
    }
  };

  // ===============================================
  // 2. CHECK PERMISSION STATUS (without requesting)
  // ===============================================

  const checkCameraStatus = async () => {
    const status = await checkCameraPermission();
    setPermissionStatus(`Camera Status: ${status}`);
  };

  const checkLocationStatus = async () => {
    const status = await checkLocationPermission();
    setPermissionStatus(`Location Status: ${status}`);
    
    // Example: Show different UI based on permission status
    if (status === PermissionStatus.GRANTED) {
      // Show location features
    } else {
      // Show request permission button
    }
  };

  // ===============================================
  // 3. MULTIPLE PERMISSIONS AT ONCE
  // ===============================================

  const requestMultiplePerms = async () => {
    const permissions = [
      PermissionType.CAMERA,
      PermissionType.LOCATION,
      PermissionType.MICROPHONE,
      PermissionType.READ_EXTERNAL_STORAGE
    ];

    try {
      const results = await requestMultiplePermissions(permissions);
      
      let statusText = 'Multiple Permissions:\n';
      
      // Check each permission result
      if (results[PermissionType.CAMERA] === PermissionStatus.GRANTED) {
        statusText += '📸 Camera: Granted\n';
      } else {
        statusText += '📸 Camera: Denied\n';
      }
      
      if (results[PermissionType.LOCATION] === PermissionStatus.GRANTED) {
        statusText += '📍 Location: Granted\n';
      } else {
        statusText += '📍 Location: Denied\n';
      }
      
      if (results[PermissionType.MICROPHONE] === PermissionStatus.GRANTED) {
        statusText += '🎤 Microphone: Granted\n';
      } else {
        statusText += '🎤 Microphone: Denied\n';
      }
      
      if (results[PermissionType.READ_EXTERNAL_STORAGE] === PermissionStatus.GRANTED) {
        statusText += '📁 Storage: Granted\n';
      } else {
        statusText += '📁 Storage: Denied\n';
      }
      
      setPermissionStatus(statusText);
      
      // Now use the permissions that were granted
      const allGranted = Object.values(results).every(
        status => status === PermissionStatus.GRANTED
      );
      
      if (allGranted) {
        // All permissions granted, proceed with full functionality
        startFullFeatures();
      } else {
        // Some permissions denied, show limited functionality
        startLimitedFeatures();
      }
      
    } catch (error) {
      console.error('Error requesting multiple permissions:', error);
    }
  };

  // ===============================================
  // 4. PERMISSION WITH AUTOMATIC SETTINGS HANDLING
  // ===============================================

  const requestCameraWithSettings = async () => {
    await handlePermissionWithSettings(
      PermissionType.CAMERA,
      {
        title: 'Camera Required',
        message: 'This feature requires camera access to scan QR codes.'
      },
      // onGranted callback
      () => {
        setPermissionStatus('Camera: Granted with settings handler ✅');
        openQRScanner();
      },
      // onDenied callback
      () => {
        setPermissionStatus('Camera: Denied - Settings alert shown');
      }
    );
  };

  // ===============================================
  // 5. SPECIFIC USE CASE EXAMPLES
  // ===============================================

  // Example: Photo Gallery Access
  const accessPhotoGallery = async () => {
    const status = await requestStorageReadPermission();
    
    if (status === PermissionStatus.GRANTED) {
      // Open image picker or gallery
      setPermissionStatus('Gallery access granted!');
    } else if (status === PermissionStatus.NEVER_ASK_AGAIN) {
      Alert.alert(
        'Storage Permission Required',
        'Please enable storage permission in app settings to access photos.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() }
        ]
      );
    }
  };

  // Example: Voice Recording
  const startVoiceRecording = async () => {
    // Check microphone permission first
    let status = await checkMicrophonePermission();
    
    if (status !== PermissionStatus.GRANTED) {
      // Request permission
      status = await requestMicrophonePermission({
        title: 'Microphone Permission',
        message: 'Allow access to record voice messages?'
      });
    }
    
    if (status === PermissionStatus.GRANTED) {
      setPermissionStatus('Recording started... 🎤');
      // Start recording logic here
    } else {
      setPermissionStatus('Cannot record without microphone permission');
    }
  };

  // Example: Make Phone Call
  const makePhoneCall = async () => {
    const status = await requestCallPhonePermission();
    
    if (status === PermissionStatus.GRANTED) {
      // Make the call
      const phoneNumber = '+1234567890';
      Linking.openURL(`tel:${phoneNumber}`);
    } else {
      Alert.alert('Permission Denied', 'Cannot make calls without phone permission');
    }
  };

  // ===============================================
  // 6. COMPONENT LIFECYCLE PERMISSION CHECKS
  // ===============================================

  useEffect(() => {
    // Check permissions on component mount
    checkInitialPermissions();
  }, []);

  const checkInitialPermissions = async () => {
    const cameraStatus = await checkCameraPermission();
    const locationStatus = await checkLocationPermission();
    
    setPermissionStatus(`Initial Status:\nCamera: ${cameraStatus}\nLocation: ${locationStatus}`);
    
    // Show appropriate UI based on permissions
    if (cameraStatus === PermissionStatus.GRANTED && 
        locationStatus === PermissionStatus.GRANTED) {
      // Show full featured UI
    } else {
      // Show permission request UI
    }
  };

  // ===============================================
  // 7. CONDITIONAL FEATURE ACCESS
  // ===============================================

  const handleFeatureAccess = async (feature: string) => {
    switch (feature) {
      case 'camera':
        const cameraStatus = await checkCameraPermission();
        if (cameraStatus !== PermissionStatus.GRANTED) {
          await requestCameraPermission();
        } else {
          openCamera();
        }
        break;
        
      case 'location':
        const locationStatus = await checkLocationPermission();
        if (locationStatus !== PermissionStatus.GRANTED) {
          await requestLocation();
        } else {
          getCurrentLocation();
        }
        break;
        
      case 'contacts':
        const contactsStatus = await checkContactsReadPermission();
        if (contactsStatus !== PermissionStatus.GRANTED) {
          await requestContactsReadPermission();
        } else {
          accessContacts();
        }
        break;
    }
  };

  // ===============================================
  // HELPER FUNCTIONS (implement these based on your needs)
  // ===============================================

  const openCamera = () => {
    console.log('Opening camera...');
    // Your camera opening logic
  };

  const openQRScanner = () => {
    console.log('Opening QR scanner...');
    // Your QR scanner logic
  };

  const getCurrentLocation = () => {
    console.log('Getting current location...');
    // Your location getting logic
  };

  const startFullFeatures = () => {
    console.log('All permissions granted - starting full features');
  };

  const startLimitedFeatures = () => {
    console.log('Limited permissions - starting limited features');
  };

  const accessContacts = () => {
    console.log('Accessing contacts...');
  };

  // ===============================================
  // COMPONENT RENDER
  // ===============================================

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Permission Examples</Text>
      
      <Text style={styles.status}>{permissionStatus}</Text>
      
      <View style={styles.buttonContainer}>
        {/* Single Permission Requests */}
        <Button title="Request Camera" onPress={requestCamera} />
        <Button title="Request Location" onPress={requestLocation} />
        <Button title="Request Camera with Settings" onPress={requestCameraWithSettings} />
        
        {/* Permission Status Checks */}
        <Button title="Check Camera Status" onPress={checkCameraStatus} />
        <Button title="Check Location Status" onPress={checkLocationStatus} />
        
        {/* Multiple Permissions */}
        <Button title="Request Multiple Permissions" onPress={requestMultiplePerms} />
        
        {/* Specific Use Cases */}
        <Button title="Access Photo Gallery" onPress={accessPhotoGallery} />
        <Button title="Start Voice Recording" onPress={startVoiceRecording} />
        <Button title="Make Phone Call" onPress={makePhoneCall} />
        
        {/* Conditional Feature Access */}
        <Button title="Use Camera Feature" onPress={() => handleFeatureAccess('camera')} />
        <Button title="Use Location Feature" onPress={() => handleFeatureAccess('location')} />
        <Button title="Use Contacts Feature" onPress={() => handleFeatureAccess('contacts')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  status: {
    fontSize: 14,
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    gap: 10,
  },
});

export default PermissionExamples;

// ===============================================
// ALTERNATIVE USAGE PATTERNS
// ===============================================

// If you imported everything as default:
// const handleCameraWithDefault = async () => {
//   const status = await Permissions.requestCameraPermission();
//   // ... handle status
// };

// If you imported with * as Permissions:
// const handleCameraWithNamespace = async () => {
//   const status = await Permissions.requestCameraPermission();
//   // ... handle status
// };

// ===============================================
// CUSTOM HOOK EXAMPLE (Optional Advanced Usage)
// ===============================================

// You can also create a custom hook for easier usage:
// const usePermissions = () => {
//   const [cameraPermission, setCameraPermission] = useState(PermissionStatus.DENIED);
//   const [locationPermission, setLocationPermission] = useState(PermissionStatus.DENIED);
  
//   const checkAllPermissions = async () => {
//     const camera = await checkCameraPermission();
//     const location = await checkLocationPermission();
//     setCameraPermission(camera);
//     setLocationPermission(location);
//   };
  
//   const requestAllPermissions = async () => {
//     const results = await requestMultiplePermissions([
//       PermissionType.CAMERA,
//       PermissionType.LOCATION
//     ]);
//     setCameraPermission(results[PermissionType.CAMERA]);
//     setLocationPermission(results[PermissionType.LOCATION]);
//   };
  
//   return {
//     cameraPermission,
//     locationPermission,
//     checkAllPermissions,
//     requestAllPermissions,
//   };
// };