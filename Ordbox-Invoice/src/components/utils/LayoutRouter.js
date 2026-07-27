import { Stack } from 'expo-router';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

export const LayoutRouter = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Stack>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(pages)" options={{ headerShown: false }} />
      </Stack.Protected>      
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />      
    </Stack>
  );
};
