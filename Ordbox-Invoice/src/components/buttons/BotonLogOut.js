import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Pressable, Text, View } from 'react-native';
const BotonLogOut= ()=> {
  const router = useRouter();
  const {logout} = useContext(AuthContext)

  const SignOut=async()=> {
    try {
      await removeItem("token");
      await removeItem("refreshToken");
    } catch (error) {
      
    } finally {
      await logout();
    }
   
  } 

  return(
    <View style={{ borderTopWidth: 1, borderTopColor: '#CCCCCC', width: 200 }}>
      <Pressable onPress={SignOut}>
        <Text style={{ color: 'red', alignSelf: 'center', fontSize: 15, top: 10}}>Cerrar Sesión</Text>
      </Pressable>
    </View>
  )
}

export default BotonLogOut;