import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '@/src/features/auth/screens/SplashScreen';
import { OnboardingScreen } from '@/src/features/auth/screens/OnboardingScreen';
import { LoginScreen } from '@/src/features/auth/screens/LoginScreen';
import { RegisterScreen } from '@/src/features/auth/screens/RegisterScreen';
import { BottomTabs } from './BottomTabs';
import { useUserStore } from '@/src/stores/userStore';
import { useTheme } from '@/src/shared/theme/ThemeContext';

const Stack = createNativeStackNavigator();

export function RootStack() {
  const [appState, setAppState] = useState<'splash' | 'onboarding' | 'auth' | 'app'>('splash');
  const [currentAuthScreen, setCurrentAuthScreen] = useState<'login' | 'register'>('login');
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);
  const setLoggedIn = useUserStore((state) => state.setLoggedIn);
  const { colors } = useTheme();

  useEffect(() => {
    if (isLoggedIn) {
      setAppState('app');
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    setLoggedIn(false);
    setAppState('auth');
    setCurrentAuthScreen('login');
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade',
        }}
      >
        {appState === 'splash' && (
          <Stack.Screen name="Splash">
            {() => (
              <SplashScreen
                onDone={() => setAppState('auth')}
              />
            )}
          </Stack.Screen>
        )}

        {appState === 'onboarding' && (
          <Stack.Screen name="Onboarding">
            {() => (
              <OnboardingScreen
                onComplete={() => setAppState('auth')}
              />
            )}
          </Stack.Screen>
        )}

        {appState === 'auth' && (
          <>
            {currentAuthScreen === 'login' && (
              <Stack.Screen name="Login">
                {() => (
                  <LoginScreen
                    onLoginSuccess={() => setAppState('app')}
                    onNavigateToRegister={() => setCurrentAuthScreen('register')}
                  />
                )}
              </Stack.Screen>
            )}
            {currentAuthScreen === 'register' && (
              <Stack.Screen name="Register">
                {() => (
                  <RegisterScreen
                    onRegisterSuccess={() => setAppState('app')}
                    onNavigateToLogin={() => setCurrentAuthScreen('login')}
                  />
                )}
              </Stack.Screen>
            )}
          </>
        )}

        {appState === 'app' && (
          <Stack.Screen name="MainTabs">
            {() => <BottomTabs onLogout={handleLogout} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
