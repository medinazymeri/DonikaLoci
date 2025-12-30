import React, { useEffect, useState } from 'react';
import { StatusBar, ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Contexts
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { ArtworksProvider } from './src/context/ArtworksContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { LanguageProvider, useLanguage } from './src/context/LanguageContext';

// Navigation
import { TabNavigator } from './src/navigation';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore any errors here
});

const AppContent = () => {
  const { theme, isLoading: themeLoading } = useTheme();
  const { isLoading: languageLoading } = useLanguage();
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // You can add additional initialization here if needed
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    if (!themeLoading && !languageLoading) {
      prepare();
    }
  }, [themeLoading, languageLoading]);

  useEffect(() => {
    if (appIsReady && !themeLoading && !languageLoading) {
      SplashScreen.hideAsync().catch(() => {
        // Ignore errors
      });
    }
  }, [appIsReady, themeLoading, languageLoading]);

  if (!appIsReady || themeLoading || languageLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <TabNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <LanguageProvider>
          <ArtworksProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
          </ArtworksProvider>
        </LanguageProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
