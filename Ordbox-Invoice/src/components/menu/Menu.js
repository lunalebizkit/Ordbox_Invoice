import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const Menu = () => {  
  const colorScheme = useColorScheme();

  return (
      <View style={styles.container}>      
        <Image style={styles.image} source={require('../../assets/img/logo.png')} />
        <Text style={colorScheme == 'dark' ? styles.nombreDarkApp : styles.nombreApp}>APP</Text><Text style={colorScheme == 'dark'? styles.inclinadoDark : styles.inclinado}>ASIONADOS</Text>
      </View>
  );
};


const styles = StyleSheet.create({
 container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    height: 20,
    top: 5
  },
  image: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    marginRight: 10,
  },
  nombreApp: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
  },
   inclinado: {
    fontSize: 18,
    fontStyle: 'italic',
    color: 'black',
    fontWeight: 'bold',
  },
  nombreDarkApp: {
    color: Colors.dark.text,
    fontWeight: 'bold',
    fontSize: 18,
  },
   inclinadoDark: {
    fontSize: 18,
    fontStyle: 'italic',
    color: Colors.dark.text,
    fontWeight: 'bold',
  },


});

export default Menu;