// File: app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
// 1. We imported useRouter and useSegments to control navigation
import { Stack, useRouter, useSegments } from 'expo-router'; 
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
// 2. We imported our Auth features
import { AuthProvider } from '@/src/features/auth/providers/AuthProvider';
import { useAuth } from '@/src/features/auth/hooks/useAuth';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

// 3. The Root component now wraps the visual tree inside the AuthProvider
export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}

// 4. The inner component where we handle the routing logic
function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { session, isLoading } = useAuth(); // Getting the auth state
  const segments = useSegments(); // Getting the current route (e.g., ['login'] or ['(tabs)', 'index'])
  const router = useRouter();

 // 5. THE BOUNCER: Watches the auth state and forces navigation
 useEffect(() => {
  // Don't do anything while Supabase is still reading the iOS Keychain
  if (isLoading) return;

  // We check if the user is inside the (auth) folder group
  const inAuthGroup = segments[0] === '(auth)';

  if (!session && !inAuthGroup) {
    // Rule A: No session? Kick to the login file.ç
    // Notice: The URL is just '/login' because (auth) is invisible in the path!
    router.replace('/(auth)/login');
    
  } else if (session && inAuthGroup) {
    // Rule B: Has session but sitting in the auth group? Send to tabs.
    router.replace('/(tabs)');
  }
}, [session, isLoading, segments]);
  // 6. Hide the splash screen ONLY when Auth is fully loaded
  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  // Show a blank screen with background color while Auth is loading 
  // to avoid rendering the tabs for a split second
  if (isLoading) {
    return <View style={{ flex: 1, backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }} />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* 7. We explicitly added the login screen to the root stack without a header */}
        <Stack.Screen 
          name="(auth)/login" 
          options={{ 
            title: 'Sign In', // Título do Header
            headerShadowVisible: false, // Remove o divider
            animation: 'fade', // Mantém a sua animação suave
            // Você também pode adicionar a cor de fundo do cabeçalho aqui se precisar:
            // headerStyle: { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }
          }} 
        />
                <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}