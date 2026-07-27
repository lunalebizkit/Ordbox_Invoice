import Menu from '@/components/menu/Menu';
import MenuImagen from '@/components/menu/MenuImagen';
import { Colors } from '@/constants/theme';
import { AuthContext } from '../../context/AuthContext';
import { CanchaProvider } from '../../context/CanchaContext';
import { DeporteProvider } from '../../context/DeporteContext';
import { SnackbarProvider } from '../../context/SnackbarContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Redirect } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import React, { useContext } from 'react';
import { PaperProvider } from 'react-native-paper';

export default function PagesLayout() {
  const { isAuthenticated } = useContext(AuthContext);  
    const colorScheme = useColorScheme();

  if (!isAuthenticated) {
      return <Redirect href="/(auth)/Signin" />;
  }

  return (
    <PaperProvider>
      <SnackbarProvider>
        <DeporteProvider>
          <CanchaProvider>
            <Drawer drawerContent={MenuImagen} screenOptions={{ drawerPosition: 'right', headerStatusBarHeight: 20 }}>
              <Drawer.Screen name="deportes" options={{ headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel:'DEPORTES' }} />
              <Drawer.Screen name="deportePagina" options={{  headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel: ()=> null, drawerItemStyle: {height: 0} }} />
              <Drawer.Screen name="cancha" options={{ headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel: () => null, drawerItemStyle: { height: 0 }, }} />
              <Drawer.Screen name="miReservaLista" options={{ headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel: 'MIS RESERVAS'}} />
              <Drawer.Screen name="reserva" options={{ headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel: () => null, drawerItemStyle: { height: 0 }, }} />
              <Drawer.Screen name="reservaDiaria" options={{ headerTitle:()=>(<Menu />), headerStyle:{backgroundColor: colorScheme == 'dark' ? Colors.btn_dark_color : 'lightblue'}, drawerLabel: () => null, drawerItemStyle: { height: 0 }, }} />
            </Drawer>
          </CanchaProvider>
        </DeporteProvider>
      </SnackbarProvider>
    </PaperProvider>
  )
}