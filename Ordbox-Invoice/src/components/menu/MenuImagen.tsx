import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { RootState } from '@/store/Store';
import { Drawer } from 'expo-router/drawer';
import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { useSelector } from 'react-redux';
import BotonLogOut from '../buttons/BotonLogOut';

const MenuImagen = (props: any) => {
  const usuario = useSelector((state: RootState) => state.user.userName);
  const perfil = require('../../assets/img/perfil.png');
  const colorScheme = useColorScheme();

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.imageContainer}>
        <Image source={perfil} style={styles.image} />
      </View>
      <Text style={colorScheme === 'dark' ? styles.userDark : styles.user}>
        {usuario}
      </Text>

      {/* Aquí puedes renderizar tus items de drawer manualmente */}
      {/* props.navigation.navigate('miReservaLista') etc. */}

      <View style={{ position: 'absolute', bottom: '10%', alignSelf: 'center' }}>
        <BotonLogOut />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({    
    imageContainer: {
      alignSelf: 'center',
      width: 130,
      height: 130,
      borderRadius: 75,
      overflow: 'hidden',
      backgroundColor: 'lightgray',
      margin: 10
    },
    image: {
      width: '100%',
      height: '100%',
    },
    user: {
      alignSelf: 'center',
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10
    },
    userDark: {
      alignSelf: 'center',
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      color: Colors.dark.text
    }
  });

  export default MenuImagen;