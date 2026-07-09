/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View, BackHandler, ToastAndroid, Platform } from 'react-native';
import React, { useState, useRef, useEffect } from 'react';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { SplashScreen } from './SplashScreen';
import { LoadingScreen } from './LoadingScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <AppContent />
      )}
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const webviewRef = useRef<any>(null);

  useEffect(() => {
    const lastBackPressed = { current: 0 } as { current: number };

    const onBackPress = () => {
      if (webviewRef.current && canGoBack) {
        webviewRef.current.goBack();
        return true; // handled by webview
      }

      // Double-press to exit on Android only
      if (Platform.OS === 'android') {
        const now = Date.now();
        if (now - lastBackPressed.current < 2000) {
          BackHandler.exitApp();
          return true;
        }
        lastBackPressed.current = now;
        ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
        return true; // consumed
      }

      // For other platforms, consume the event (prevent accidental exits)
      return true;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [canGoBack]);

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        source={{ uri: 'https://olastute.com/' }}
        style={styles.webView}
        // onLoadStart={() => setIsLoading(true)}
        // onLoadEnd={() => setIsLoading(false)}
        onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
      />
      {/* <LoadingScreen isLoading={isLoading} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
});

export default App;
