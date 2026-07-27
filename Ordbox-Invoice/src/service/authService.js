import axios from 'axios';
import { Service } from './Services';

export const loginUser = async (data) => {
  try {
    const result = await axios.post(`${Service.SignIn}`, data);
    return result;
  } catch (error) {
    console.error("Axios error:", error.message);
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}

export const signUpUser = async (data) =>{
  try {
    const result = await axios.post(`${Service.SignUp}`, data);
    return result;
  } catch (error) {
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}

export const resetPasswordUser = async (data) =>{
  try {
    const result = await axios.post(`${Service.ResetPassword}`, data);
    return result;
  } catch (error) {
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}

export const getValidateCode = async (data) =>{
  try {
    const result = await axios.post(`${Service.GetValidationCode}`, data);
    return result.data;
  } catch (error) {
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}

export const refreshToken = async (data) => {
  try {    
    const result = await axios.post(`${Service.RefreshToken}`, data);    
    return result;
  } catch (error) {
    console.error("Axios error:", error.message);
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}


