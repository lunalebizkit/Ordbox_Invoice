import { getCanchas, getListaReservaDiaria, getListMisReservas, getTurnos, setCancelarReserva, setConfirmarReserva, setLike, setReserva } from '@/service/deportesServices';
import { getItem } from '@/utils/storage';
import * as SecureStore from 'expo-secure-store';
import { createContext, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { SnackbarContext } from './SnackbarContext';

export const DeporteContext = createContext();

export const DeporteProvider = ({children})=>{
    const { showSnackbar } = useContext(SnackbarContext);
    const {setIsAuthenticated} = useContext(AuthContext);

    const getListCanchas = async(request)=>{
        try{        
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await getCanchas(request, headers);
            return response;
        }catch (error){
            if (error?.status == 401){
                await sessionExpired();
            }
        }
    }

    const likeCancha = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await setLike(request, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
               await sessionExpired(); 
            }
        }
    }

    const sessionExpired= async()=>{
        await SecureStore.deleteItemAsync('token');
        await SecureStore.deleteItemAsync('nombreUsuario');
        showSnackbar('Sesión expirada. Inicie sesión nuevamente.');
        setTimeout(()=>{
        setIsAuthenticated(false);
        },1000);
    }

    const reservarCancha = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await setReserva(request, headers);

            if (response.status === 200){
                showSnackbar('Reserva realizada!.');
            }else{
                showSnackbar('No se pudo realizar la reserva.');
            }
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
            showSnackbar('No se pudo realizar la reserva.');
        }
    }

    const getTurno = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await getTurnos(request, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
        }
    }

    const getListaTurnoDiaria = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await getListaReservaDiaria(request, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
        }
    }

    const getMisReservas = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await getListMisReservas(request, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
        }
    }
    
    const setCancelarMiReserva = async(id)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await setCancelarReserva(id, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
        }
    }
    
    const setConfirmarMiReserva = async(request)=>{
        try {
            const token = await getItem('token');
            const headers = { headers: { Authorization: `Bearer ${token}` } };
            const response = await setConfirmarReserva(request, headers);
            return response;
        } catch (error) {
            if (error?.status == 401){
            await sessionExpired(); 
            }
        }
    }

return(
    <DeporteContext.Provider value={{getListCanchas, likeCancha, reservarCancha, getTurno, getListaTurnoDiaria, getMisReservas, setCancelarMiReserva, setConfirmarMiReserva}}>
        {children}
    </DeporteContext.Provider>
)
}