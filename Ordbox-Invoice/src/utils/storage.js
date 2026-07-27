import * as SecureStore from 'expo-secure-store';

export const setTokenStorage = async (data) => {  
  const { token } = data;
  await SecureStore.setItemAsync('token', token).catch(error =>
    console.log(error))
};

export const setNombreUsuarioStorage = async (data) => {
  const { userName, id } = data;
  await SecureStore.setItemAsync('nombreUsuario', isString(userName) ? userName : JSON.stringify(userName)).catch(error =>
    console.log(error, userName));
  await SecureStore.setItemAsync('userId',isString(id) ? id : JSON.stringify(id)).catch(error =>
    console.log(error, id));
};

export const saveItem = async (key, value) => {
  try {
    const jsonValue = isString(value) ? value : JSON.stringify(value);
    await SecureStore.setItemAsync(key, jsonValue);
  } catch (error) {
    console.error(`Error al guardar ${key}:`, error);
  }
};

export const setRefreshTokenStorage = async (data) => {  
  const { refreshToken } = data;
  await SecureStore.setItemAsync('refreshToken', JSON.stringify(refreshToken)).catch(error =>
    console.log(error))
};

// Obtiene un valor por su clave
export const getItem = async (key) => {
  try {
    const jsonValue = await SecureStore.getItemAsync(key);
    return jsonValue != null ? jsonValue : null;
  } catch (error) {
    console.error(`Error al obtener ${key}:`, error);
    return null;
  }
};

// Elimina un valor por su clave
export const removeItem = async (key) => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.error(`Error al eliminar ${key}:`, error);
  }
};

function isString(value) {
  return typeof value === 'string';
}