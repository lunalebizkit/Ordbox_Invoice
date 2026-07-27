import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';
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

const ForgotPassword = () => {

  const [isLoading, setIsLoading] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const { control, handleSubmit, watch, reset, formState: { errors } } = useForm();
  const colorScheme = useColorScheme();
  const { resetPassword, getValidationCode } = useContext(AuthContext);
  const { showSnackbar } = useContext(SnackbarContext);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {     
      const responseRP = await resetPassword(data);

      if (responseRP) {
        reset();
        setTimeout(()=>{
        router.replace('Signin');
        setIsLoading(false);
       }, 1500)
      }            
      setIsLoading(false);
    } 
    catch (error) {
      showSnackbar('Ocurrio un error, por favor vuelva a intentarlo luego.');
      setIsLoading(false);
    }
  };
  
  const onSendCode = async (data) => {
    setIsLoading(true);
    try {
      const responseVCode = await getValidationCode(data);
      
      if(responseVCode) {          
        setIsCodeSent(true);
      }
      
      setIsLoading(false);
    } 
    catch (error) {
      showSnackbar('Ocurrio un error, por favor vuelva a intentarlo luego.');
      setIsLoading(false);
    }
  };

  return (<KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

      <View style={styles.inner}>
        <Logo texto={'RECUPERAR CUENTA'} />
        
        <KeyboardAwareScrollView
          contentContainerStyle={styles.containerTouchable}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}
          extraScrollHeight={15} >
          <View>
            <Controller
              control={control}
              name="email"
              rules={{
                required: 'Ingrese su correo electrónico', pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Formato de email inválido',
                }
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput value={value} placeholder="Correo electrónico" placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text} keyboardType="email-address"
                  autoCapitalize="none"
                  style={[
                  colorScheme == 'dark' ? styles.userDarkInput : styles.userInput,
                  isCodeSent && styles.disabledInput
                ]}
                  onChangeText={onChange} editable={!isCodeSent} />
              )}
            />
            {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

           { isCodeSent && (<><Controller
              control={control}
              name="confirmationCode"
              rules={{
                required: isCodeSent ? 'Ingrese el código' : false, pattern: {
                  value: /^\d{6}$/,
                  message: 'Formato de codigo inválido',
                }
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput value={value} placeholder="Ingrese código" placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text} keyboardType='numeric'
                  autoCapitalize="none"
                  style={colorScheme == 'dark' ? styles.userDarkInput : styles.userInput}
                  onChangeText={onChange} editable={isCodeSent} />
              )}
            />
            {errors.confirmationCode && <Text style={styles.error}>{errors.confirmationCode.message}</Text>}

            <Controller control={control} name="newPassword" rules={{ required: isCodeSent ?'Ingrese contraseña' : false, pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,20}$/, message: 'Debe tener entre 6 y 20 caracteres, incluyendo al menos una mayúscula, una minúscula y un número'} }} render={({ field: { onChange, value } }) => (
              <View style={styles.passwordField}>
                <TextInput value={value} placeholder="Contraseña"
                  placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text}
                  style={colorScheme == 'dark' ? styles.passDarkInput : styles.passInput} onChangeText={onChange} secureTextEntry={!showPassword} editable={isCodeSent}/>
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Feather name={showPassword ? 'eye-off' : 'eye'} size={24} color="gray" />
                </TouchableOpacity>
              </View>
            )}
            />
            {errors.newPassword && <Text style={styles.error}>{errors.newPassword.message}</Text>}

            {/* Campo confirmar contraseña */}
            <Controller
              control={control}
              name="confirmarContrasenia"
              rules={{
                validate: value => {
                  const passwordValue = watch('newPassword');
                  return value === passwordValue || `Las contraseñas no coinciden`;
                },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  placeholder="Confirmar contraseña"
                  placeholderTextColor={colorScheme == 'dark' ? Colors.dark.text : Colors.light.text}
                  style={colorScheme == 'dark' ? styles.userDarkInput : styles.userInput}
                  onChangeText={onChange}
                  secureTextEntry={true}
                  editable={isCodeSent}
                />
              )}
            />
            {errors.confirmarContrasenia && (
              <Text style={styles.error}>{errors.confirmarContrasenia.message}</Text>
            )}
         </>) }
          </View>
          <View style={{ marginTop: 40 }}>
            { !isCodeSent ? (<Button style={colorScheme == 'dark' ? styles.btnDarkContainer : styles.btnContainer} title={!isLoading ? "ENVIAR CÓDIGO" : "ENVIANDO..."} onPress={handleSubmit(onSendCode)} disabled={isLoading} /> ) : (
            <Button style={colorScheme == 'dark' ? styles.btnDarkContainer : styles.btnContainer} title="REESTABLECER CONTRASEÑA" onPress={handleSubmit(onSubmit)} disabled={isLoading} /> )}
          </View>
        </KeyboardAwareScrollView>
      </View>
    </TouchableWithoutFeedback>
  </KeyboardAvoidingView>)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    top: 20,
    padding: 20,
    flex: 1,
    justifyContent: "space-around"
  },
   userInput: {
    height: 50,
    borderColor: "#000000",
    borderBottomWidth: 1
  },
  userDarkInput: {
    height: 50,
    borderColor: Colors.dark.text,
    borderBottomWidth: 1,
    color: Colors.dark.text
  },
  error: { color: 'red' },
  containerTouchable: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  }, btnContainer: {
    backgroundColor: "white",
    marginTop: 20
  },
  btnDarkContainer: {
    backgroundColor: Colors.btn_dark_color,
    marginTop: 20,
    color: Colors.btn_dark_color
  }
  , passwordField: {
    height:50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  passInput: {
    height: 50,
    borderColor: "#000000",
    borderBottomWidth: 1,
    flex: 1,
    paddingHorizontal: 0,
    textAlign: 'left'
  },
  passDarkInput: {
    height: 50,
    borderColor: Colors.dark.text,
    borderBottomWidth: 1,
    flex: 1,
    paddingHorizontal: 0,
    textAlign: 'left',
    color: Colors.dark.text
  },
  disabledInput: {
    textDecorationColor: '#ccc',
    color: '#666',
    borderColor: '#ccc',
  },
});

export default ForgotPassword;