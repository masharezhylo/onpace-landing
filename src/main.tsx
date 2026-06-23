import { AppRegistry } from 'react-native';
import App from './App';

// react-native-web: registering + runApplication injects RNW's style reset
// and mounts the app full-window so ScrollView flex:1 fills the viewport.
AppRegistry.registerComponent('OnpaceLanding', () => App);
AppRegistry.runApplication('OnpaceLanding', {
  rootTag: document.getElementById('root'),
});
