/**
 * Kitap Okuyucu — giriş noktası
 * Buffer polyfill EN BAŞTA olmalı (ses ve dosya işleme kodları kullanır).
 */
import {Buffer} from 'buffer';
global.Buffer = global.Buffer ?? Buffer;

import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import TrackPlayer from 'react-native-track-player';
import App from './App';
import {name as appName} from './app.json';
import {PlaybackService} from './src/services/PlaybackService';

AppRegistry.registerComponent(appName, () => App);

// react-native-track-player: bildirim / kulaklık düğmeleri için arka plan servisi
TrackPlayer.registerPlaybackService(() => PlaybackService);
