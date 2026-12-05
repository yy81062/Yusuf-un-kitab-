import React, {useEffect, useState, useCallback} from 'react';
import {
  StatusBar, View, Image, Text, ActivityIndicator,
  PermissionsAndroid, Platform,
} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {ThemeProvider, useTheme} from './src/context/ThemeContext';
import {AppProvider, useApp} from './src/context/AppContext';
import {PlayerProvider} from './src/context/PlayerContext';
import AppNavigator from './src/navigation/AppNavigator';
import WelcomeScreen from './src/screens/WelcomeScreen';
import {DB} from './src/services/DatabaseService';
import {TTS} from './src/services/TTSService';
import {FileService} from './src/services/FileService';

const ONBOARD_KEY = '@ko_onboarded_v1';

function Splash() {
  const {theme: t} = useTheme();
  return (
    <View style={{flex: 1, backgroundColor: t.bg, alignItems: 'center', justifyContent: 'center', gap: 16}}>
      <Image source={require('./assets/logo.png')} style={{width: 120, height: 120, borderRadius: 28}} />
      <Text style={{color: t.text, fontSize: 24, fontWeight: '900'}}>Yusuf Okuyucu</Text>
      <ActivityIndicator color={t.accent} />
    </View>
  );
}

/** Veritabanı açılmadan hiçbir ekran/context yüklenmez (açılışta boş kütüphane hatası çözüldü). */
function Boot({children}: {children: React.ReactNode}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      await DB.init();
      setReady(true);
      TTS.init();   // arka planda; arayüzü bekletmez
      if (Platform.OS === 'android' && Number(Platform.Version) >= 33) {
        // Okuma bildirimi (duraklat/devam) için gerekli
        PermissionsAndroid.request('android.permission.POST_NOTIFICATIONS' as any).catch(() => {});
      }
    })();
  }, []);

  return ready ? <>{children}</> : <Splash />;
}

function Content() {
  const {theme, isDark} = useTheme();
  const {addBook} = useApp();
  const [onboarded, setOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(ONBOARD_KEY)
      .then(v => setOnboarded(v === '1'))
      .catch(() => setOnboarded(true));
  }, []);

  const finish = useCallback((thenImport: boolean) => {
    AsyncStorage.setItem(ONBOARD_KEY, '1').catch(() => {});
    setOnboarded(true);
    if (thenImport) {
      FileService.pickAndImport('any').then(r => { if (r?.book) { addBook(r.book); } });
    }
  }, [addBook]);

  if (onboarded === null) { return <Splash />; }

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />
      {onboarded ? (
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      ) : (
        <WelcomeScreen onStart={() => finish(false)} onAddBook={() => finish(true)} />
      )}
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <ThemeProvider>
          <Boot>
            <AppProvider>
              <PlayerProvider>
                <Content />
              </PlayerProvider>
            </AppProvider>
          </Boot>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
