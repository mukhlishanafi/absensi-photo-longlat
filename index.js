/**
 * @format
 */

import {AppRegistry} from 'react-native';
import 'react-native-gesture-handler';

// import App from './App';
import AppNavigator from './src/config/router/MainRouter';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => AppNavigator);
