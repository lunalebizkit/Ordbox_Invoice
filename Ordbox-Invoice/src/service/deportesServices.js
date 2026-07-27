import axios from "axios";
import { Service } from "./Services";

export const getCanchas = async(body, headers) =>{
    try{
      const response = await axios.post(`${Service.EstablecimientosLista}`,
          body, headers);
          return response;
    }
    catch (error) {
    if (error.response) {
      // Error del servidor con código HTTP
      throw error.response;
    } else {
      // Error de red u otro
      throw new Error('Error de conexión');
    }
  }
}

export const setLike = async(body, headers) =>{
  try {
    const response = await axios.post(`${Service.MeGusta}`, body, headers);
    return response;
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

export const setReserva = async(body, headers) =>{
  try {
    const response = await axios.post(`${Service.Resevar}`, body, headers);
    return response;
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

export const getTurnos = async(body, headers)=>{
  try {
    const response = await axios.post(`${Service.ListaHorarios}`, body, headers);
    return response;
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

export const getListaReservaDiaria = async(body, headers)=>{
  try {
    const response = await axios.post(`${Service.ListaHorariosDiaria}`, body, headers);
    return response;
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

export const getListMisReservas = async(body, headers)=>{
  try {
    const response = await axios.get(`${Service.MisReservas}${body}`, headers);
    return response;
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

export const setCancelarReserva = async(id, headers)=>{
  try {
    const response = await axios.get(`${Service.CancelarReserva}${id}`, headers);
    return response;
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

export const setConfirmarReserva = async(request, headers)=>{
  try {
    const response = await axios.post(`${Service.ConfirmarReserva}`,request, headers);
    return response;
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