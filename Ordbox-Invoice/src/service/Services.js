import { APIBASE } from '../appasionados.json';
const {api, apibase, url} = APIBASE;
export const Service ={
    SignIn: `${url}${apibase}Access/Auth`,
    SignUp: `${url}${apibase}Access/Register`,
    RefreshToken: `${url}${apibase}Access/RefreshToken`,
    ResetPassword: `${url}${apibase}Access/Resetpassword`,
    GetValidationCode: `${url}${apibase}Access/GetValidationCode`,
    Canchas:`${url}${apibase}Cancha/Lista`,
    EstablecimientosLista: `${url}${apibase}Establecimiento/listamobile`,
    Cancha:`${url}${apibase}Establecimiento/Id?id=`,
    MeGusta:`${url}${apibase}Establecimiento/MeGusta`,
    ListaHorarios:`${url}${apibase}Reserva/Horarios`,
    ListaHorariosDiaria:`${url}${apibase}Reserva/HorariosDiaria`,
    Resevar:`${url}${apibase}Reserva/Nuevo`,
    MisReservas:`${url}${apibase}Reserva/MisReservas?pages=`,
    CancelarReserva:`${url}${apibase}Reserva/CancelarReserva?Id=`,
    ConfirmarReserva:`${url}${apibase}Reserva/ConfirmarReserva?Id=`
}
