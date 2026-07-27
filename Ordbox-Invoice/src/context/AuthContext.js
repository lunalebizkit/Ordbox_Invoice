import { getValidateCode, loginUser, refreshToken, resetPasswordUser, signUpUser } from '../service/authService';
import { setUserName } from '@/store/slice/userSlice';
import { getItem, removeItem, saveItem, setNombreUsuarioStorage, setRefreshTokenStorage, setTokenStorage } from '@/utils/storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { createContext, useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { SnackbarContext } from './SnackbarContext';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { showSnackbar } = useContext(SnackbarContext);
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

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
          router.replace({ pathname: '/(pages)/deportes', params: { pagina: 'Signin' } });
        }
      } else {
        setIsAuthenticated(false);
        setBiometricEnabled(false);
      }
    } else {
      setIsAuthenticated(false);
    }
  }

  useEffect(() => {
    const loadSession = async () => {
      const token = await getItem('token');
      const userData = await getItem('nombreUsuario');
      const isStorageBiomEnabled = await isBiometricEnabled();
      setBiometricEnabled(isStorageBiomEnabled);
      const refreshToken = await getItem('refreshToken');

      if (isStorageBiomEnabled && refreshToken) {
        setBiometricEnabled(true);
        await tryBiometricAuth();
      } else {
        setBiometricEnabled(false);
      }

      if (token && userData && !isStorageBiomEnabled) {
        setIsAuthenticated(!!token);
        dispatch(setUserName(userData));
        router.replace({ pathname: '/(pages)/deportes', params: { pagina: 'Signin' } });
      }

      setLoading(false);
    };
    loadSession();
  }, []);


  const login = async (formData) => {
    try {
      const result = await loginUser(formData);
      await saveUserDataInStorage(result);
      const isStorageBiomEnabled = await isBiometricEnabled();

      if (isStorageBiomEnabled) {
        await setRefreshTokenStorage(result.data);
        await saveItem('refreshTokenExpiryTime', result.data?.refreshTokenExpiryTime);
        setBiometricEnabled(true);
      }

      setIsAuthenticated(true);
      showSnackbar('Bienvenido');
      return result;

    } catch (error) {
      if (error.status === 403) {
        showSnackbar('Usuario o contraseña incorrecta.');
      } else {
        showSnackbar('No se pudo iniciar sesión.');
      }
    }
  };

  const signup = async (formData) => {
    try {
      const result = await signUpUser(formData);
      showSnackbar('Registro exitoso', 'Inicie sesión.');
      return result;
    } catch (error) {
      showSnackbar(error.data.descripcion);
    }
  }

  const resetPassword = async (formData) => {
    try {
      const result = await resetPasswordUser(formData);
      showSnackbar('Se ha reestablecido su contraseña, por favor inicie sesión.');
      return result;
    } catch (error) {
      showSnackbar(error?.data?.descripcion);
    }
  }

  const getValidationCode = async (formData) => {
    try {
      const result = await getValidateCode(formData);
      showSnackbar('Se ha reestablecido su contraseña, por favor revise su bandeja de entrada.');
      return result;
    } catch (error) {
      showSnackbar(error?.data?.descripcion);
    }
  }

  const logout = async () => {
    await removeItem("token");
    setIsAuthenticated(false);
  };

  const isBiometricEnabled = async () => {
    try {
      let isStorageBiometricEnabled = await getItem('biometricEnabled');

      if (isStorageBiometricEnabled) {
        isStorageBiometricEnabled = JSON.parse(isStorageBiometricEnabled);
      }

      return isStorageBiometricEnabled;
    } catch (error) {
      console.log(error);
    }
  };

  const activeBiometricLogin = async (value) => {
    try {
      return saveItem('biometricEnabled', value);
    } catch (error) {
      console.log(error);
    }
  }

  const getRefreshStorageToken = async () => {
    const refreshToken = await getItem('refreshToken');
    return refreshToken;
  }

  const getRefreshToken = async (data) => {
    try {
      const userId = await getItem('userId');
      const userName = await getItem('nombreUsuario');
      const refreshTokenExpiryTime = await getItem('refreshTokenExpiryTime');
      const request = {
        userId: JSON.parse(userId),
        userName,
        refreshToken: JSON.parse(data),
        refreshTokenExpiryTime
      }
      const result = await refreshToken(request);
      await saveUserDataInStorage(result);
      await saveItem('refreshTokenExpiryTime', result.data?.expiration);
      setIsAuthenticated(true);
      showSnackbar('Bienvenido.');
      return result;

    } catch (error) {
      if (error.status === 403) {
        showSnackbar('No se pudo iniciar sesión.');
      } else {
        showSnackbar('No se pudo iniciar sesión.');
      }
    }
  };

  async function saveUserDataInStorage(result) {
    await setTokenStorage(result.data);
    await setNombreUsuarioStorage(result.data);
    dispatch(setUserName(result.data?.userName));

  }

  return (
    <AuthContext.Provider value={{ login, logout, loading, signup, isAuthenticated, setIsAuthenticated, resetPassword, getValidationCode, biometricEnabled, setBiometricEnabled, isBiometricEnabled, activeBiometricLogin, getRefreshStorageToken, getRefreshToken }}>
      {children}
    </AuthContext.Provider>
  );
};

