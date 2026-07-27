import { LayoutRouter } from '@/components/utils/LayoutRouter';
import { AuthProvider } from '@/context/AuthContext';
import { SnackbarProvider } from '@/context/SnackbarContext';
import { store } from '../store/Store';
import { ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { Provider } from 'react-redux';
import { Colors } from '@/constants/theme';

export default function RootLayout() {
  const MyLightTheme = {
    dark: false,
    colors: {
      primary: 'rgb(10, 132, 255)',
    background: Colors.light.background,
    card: 'rgb(18, 18, 18)',
    text: 'rgb(229, 229, 231)',
    border: 'rgb(39, 39, 41)',
    notification: 'rgb(255, 69, 58)',
    },
     fonts: {
    regular: { fontFamily: 'System', fontWeight: 'normal' }, // ✅ literal aceptado
    medium: { fontFamily: 'System', fontWeight: '500' as '500' }, // ✅ cast explícito
    bold: { fontFamily: 'System', fontWeight: 'bold' }, // ✅ literal aceptado
    heavy: { fontFamily: 'System', fontWeight: '900' as '900' }, // ✅ cast explícito
  },
  };

  const MyDarkTheme = {
    dark: true,
    colors: {
      background: Colors.dark.background,
      text: Colors.dark.text,
      primary: Colors.dark.backgroundElement,
      card: '#121212',
      border: '#333333',
      notification: 'rgb(255, 69, 58)',
    },
     fonts: {
    regular: { fontFamily: 'System', fontWeight: 'normal' }, // ✅ literal aceptado
    medium: { fontFamily: 'System', fontWeight: '500' as '500' }, // ✅ cast explícito
    bold: { fontFamily: 'System', fontWeight: 'bold' }, // ✅ literal aceptado
    heavy: { fontFamily: 'System', fontWeight: '900' as '900' }, // ✅ cast explícito
  },
  };
  const colorScheme = useColorScheme();
  console.log(colorScheme);
  
  return (
    <Provider store={store} >
      <PaperProvider>
        <SnackbarProvider>
          <AuthProvider>
            <ThemeProvider value={colorScheme === 'dark' ? MyDarkTheme : MyLightTheme}>
              <LayoutRouter />
            </ThemeProvider>
          </AuthProvider>
        </SnackbarProvider>
      </PaperProvider>
    </Provider>
  );
}
