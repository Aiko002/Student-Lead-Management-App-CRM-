import { Stack } from 'expo-router';
import { LeadsProvider } from '../context/LeadsContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LeadsProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="lead/[id]" 
            options={{ 
              presentation: 'modal',
              headerShown: true,
              title: 'Lead Details'
            }} 
          />
        </Stack>
      </LeadsProvider>
    </GestureHandlerRootView>
  );
}
