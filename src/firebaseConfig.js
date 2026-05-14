import { Platform } from 'react-native';
import firebase from '@react-native-firebase/app';

// Manually initialize Firebase for iOS if not already initialized
// This is a workaround because GoogleService-Info.plist is missing from the Xcode project bundle
if (Platform.OS === 'ios' && !firebase.apps.length) {
  const firebaseConfig = {
    apiKey: "AIzaSyAqXtB4CR7tUDhANB2FZR4BeOuR8b4zBSk",
    appId: "1:718981588979:ios:f6e30868ce2e76929dd486",
    projectId: "myclinic-30bed",
    storageBucket: "myclinic-30bed.appspot.com",
    messagingSenderId: "718981588979",
  };
  try {
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase initialized manually on iOS');
  } catch (error) {
    console.log('Firebase initialization failed or already initialized:', error);
  }
}
