import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Logo from '../../components/logo/Logo';
import { Colors } from "../../constants/theme";
import { AuthContext } from '../../context/AuthContext';
import { SnackbarContext } from '../../context/SnackbarContext';

const Signin = () => {

  const [isLoading, setIsLoading] = useState(false);
  const [isBiometricActived, setIsBiometricActived] = useState(false);
  const { login, activeBiometricLogin, biometricEnabled, setBiometricEnabled, setIsAuthenticated, getRefreshStorageToken, getRefreshToken, isBiometricEnabled} = useContext(AuthContext);
  const router = useRouter();
  const { showSnackbar } = useContext(SnackbarContext);
  const { control, handleSubmit, reset, formState: { errors } } = useForm();
  const colorScheme = useColorScheme();
  const [showPassword, setShowPassword] = useState(false);  
  
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await login(data);
            
      if (response?.status === 200){
        reset();
        router.replace({pathname: '/deportes', params:{pagina: 'Signin'}});
      }
      setIsLoading(false);
    } catch (error) {
      showSnackbar('Usuario o contraseña incorrecta.');
      setIsLoading(false);
    }
  };

  async function tryBiometricAuth() {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (compatible && enrolled) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Ingresa con tu huella',
      });
      const refreshToken = await getRefreshStorageToken();      
      if (result.success && refreshToken) {
        const response = await getRefreshToken(refreshToken);
        
        if (response?.status === 200) {
        setIsAuthenticated(true);
        router.replace({pathname: '/deportes', params:{pagina: 'Signin'}});
        }
      }else {
        setIsAuthenticated(false);
        setBiometricEnabled(false);
      }
    } else {
      setIsAuthenticated(false);      
    }
  }
  
  const setBiometricActived = async () =>{
   await activeBiometricLogin('true');
   const isBiometricEnableSaved = await isBiometricEnabled();
   const refreshToken = await getRefreshStorageToken();
   if (isBiometricEnableSaved && refreshToken) {
    setBiometricEnabled(true);
    setIsBiometricActived(true);
    await tryBiometricAuth();
   }
   if (isBiometricEnableSaved && !refreshToken) {
    showSnackbar('Ingreso biométrico configurado.');
   }
  };

  return (

    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container} >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner} >
          
          <Logo texto={'INGRESO'} />

          <KeyboardAwareScrollView
            contentContainerStyle={styles.containerTouchable}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}
            extraScrollHeight={15} >
            <View>
              <Controller
                control={control}
                name="userName"
                rules={{ required: 'Ingrese usuario o correo' }}
                render={({ field: { onChange, value } }) => (
                  <TextInput value={value} placeholder="Nombre de Usuario o Correo" placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text}
                    style={colorScheme == 'dark' ? styles.userDarkInput : styles.userInput}
                    onChangeText={onChange} />
                )}
              />
              {errors.userName && <Text style={styles.error}>{errors.userName.message}</Text>}

              <Controller
                control={control}
                name="password"
                rules={{ required: 'Ingrese contraseña' }}
                render={({ field: { onChange, value } }) => (
                  <View style={styles.passwordField}>
                  <TextInput value={value} placeholder="Contraseña" placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text}
                    style={colorScheme == 'dark' ? styles.passDarkInput : styles.passInput}
                    onChangeText={onChange} secureTextEntry={!showPassword} />
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Feather name={showPassword ? 'eye-off' : 'eye'} size={24} color="gray" />
                      </TouchableOpacity>
                  </View>
                )}
              />
              {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

            </View>

            <View style={{marginTop: 40}}>
              <Button style={colorScheme == 'dark' ? styles.btnDarkContainer : styles.btnContainer} title="INGRESAR" onPress={handleSubmit(onSubmit)} disabled={isLoading} />
              <View>
                <Text style={styles.registro} onPress={() => router.push({pathname: 'SignUp'})} >¿No tenés cuenta? <Text style={styles.link}>
                  Registrate
                  </Text>
                  </Text>
              </View>
              <View style={{marginBlockStart: 0}}>
                  <Text style={styles.olvidecontrasenia}  onPress={() => router.push({pathname: 'ForgotPassword'})}>Olvidé mi contraseña</Text>
              </View>
              <View style={{marginBlockStart: 50}}>
                  <Text style={styles.olvidecontrasenia} onPress={setBiometricActived}><MaterialCommunityIcons name="fingerprint" size={24} color={colorScheme == 'dark' ? "white" : "black"} />{isBiometricActived ? ' INGRESAR CON BIOMETRÍA' : 
                  ' ACTIVAR INGRESO CON BIOMETRÍA'}</Text>                  
              </View>
              
            </View>

          </KeyboardAwareScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    top:20,
    padding: 20,
    flex: 1,
    justifyContent: "space-around"
  },  
  userInput: {
    height: 40,
    borderColor: "#000000",
    borderBottomWidth: 1
  },
  userDarkInput: {
    height: 40,
    borderColor: Colors.dark.text,
    borderBottomWidth: 1,
    color: Colors.dark.text
  },
  passInput: {
    flex: 1,
    height: 40,
    borderColor: "#000000",
    borderBottomWidth: 1,
    marginTop: 20,
    color: "#000000"
  },
  passDarkInput: {
    flex:1,
    height: 40,
    borderColor: Colors.dark.text,
    borderBottomWidth: 1,
    marginTop: 20,
    color: Colors.dark.text
  },
  btnContainer: {
    backgroundColor: "white",
    marginTop: 20
  },
  btnDarkContainer: {
    backgroundColor: Colors.btn_dark_color,
    marginTop: 20,
    color: Colors.btn_dark_color
  },
  registro: {
    alignSelf: 'center',
    marginTop: 120,
    color: '#a7a4a4ff',
    position: 'relative',
    top: -100
  },
  error: { color: 'red' },
  containerTouchable: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },
  link: {
    color: '#1E90FF',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
  olvidecontrasenia: {
    alignSelf: 'center',
    color: '#a7a4a4ff',
    top: -90
  },
  passwordField: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 0
  },
});

export default Signin;