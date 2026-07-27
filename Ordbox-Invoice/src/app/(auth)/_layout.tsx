import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
          <Stack screenOptions={{ gestureEnabled: true, headerShown: false }}>
            <Stack.Screen name="Signin" options={{headerShown: false}} />
          </Stack>
  );
}
