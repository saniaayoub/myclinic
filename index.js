/**
 * @format
 */

import 'react-native-gesture-handler';
import './src/firebaseConfig'; // Initialize Firebase before anything else
import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
