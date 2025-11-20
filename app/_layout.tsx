import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HabitProvider } from '../src/context/HabitContext';

export default function RootLayout() {
  return (
    <HabitProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="habit/create" options={{ presentation: 'modal' }} />
        <Stack.Screen name="habit/[id]" />
      </Stack>
    </HabitProvider>
  );
}
