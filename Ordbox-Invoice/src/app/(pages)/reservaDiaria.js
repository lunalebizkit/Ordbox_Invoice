import { useColorScheme } from '@/hooks/use-color-scheme';
import { futbol, padel } from '@/utils/cutomizationConstants/deporteConstants';
import { EstadoReservaEnum } from '@/utils/enums/EstadoReservaEnum';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { Button } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { connect } from 'react-redux';
import BookingModal from '../../components/bookingmodal/BookingModal';
import { Colors } from "../../constants/theme";
import { DeporteContext } from '../../context/DeporteContext';

const ReservaDiaria = () => {

  const dateNow = new Date();
  const minDate = dateNow.setDate(dateNow.getDate());
  const maxDate = dateNow.setDate(dateNow.getDate() + 60);  
  const [date, setDate] = useState(null);
  const { getListaTurnoDiaria, reservarCancha } = useContext(DeporteContext);
  const [horarios, setHorarios] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [horaReserva, setHoraReserva] = useState(null);
  const [cancha, setCancha] = useState(null);
  const [canchaId, setCanchaId] = useState(null);
  const [establecimiento, setEstablecimiento] = useState(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [deporte, setDeporte] = useState(false);
  const [turno, setTurno] = useState(null);
  const [deshabilitar, setDeshabilitar] = useState(true);
  const [filtroCalendario, setFiltroCalendario] = useState(false);
  const [filtroTurno, setFiltroTurno] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [precioTurno, setPrecioTurno] = useState(null);
  const router = useRouter();
  const colorScheme = useColorScheme();

  const onDateChange = (date) => {
    if (turno == "") {setIsFocused(true)}
    if (date != null){
      setDate(new Date(date))
      setFiltroCalendario(true);
    }
  };
  
const Reservar = async() => {
  try{
    setShowSpinner(true);
    const body = {
      id: 0,
      canchaId: canchaId,
      personaId: 0,
      reservaDia: date,
      reservaHora: horaReserva,
      reservaEstado: EstadoReservaEnum.Reservado
    };
    const response = await reservarCancha(body);
    if (response?.status === 200){
      setDate(new Date(Date.now().toLocaleString()));
      router.replace('deportes');
    }
    setModalVisible(!modalVisible);
  }catch(error){
    setModalVisible(!modalVisible);
  }finally{
    setShowSpinner(false);
  }
};
 
  async function getTurnos() {
    if (date != null && turno != null) {  
        setDeshabilitar(true);
        setHorarios(null);
        setIsFocused(false);
        const body = { deporte: (deporte) ? 2 : 1, fecha: date, turno: turno};
        const response = await getListaTurnoDiaria(body);
        
        if (response?.data == "" || response?.data == null){
          setHorarios("");
        }
        if (response?.status === 200){
          setHorarios(response.data.map(({establecimiento, cancha, canchaId, horario, precioTurno}, index) => {
            return { id: index, establecimiento: establecimiento, cancha: cancha, canchaId: canchaId, horario: horario, precioTurno: precioTurno }
          }))
        }
        setDeshabilitar(false);
  }};

  useEffect(() => {
    var isDisabled = ( (turno == null || date == null )|| (!filtroCalendario || !filtroTurno));
    setDeshabilitar(isDisabled);
  }, [turno, filtroCalendario, filtroTurno]);

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState)
    setDeporte(!deporte);
    setHorarios(null);
  };

  const handleChange = (text) => {
    const cleanedText = text.trim();
    // Reemplaza cualquier carácter no numérico por una cadena vacía
    const regex =  /^(0|1?[0-9]|2[0-3])$/;
    if (regex.test(cleanedText)){
        setTurno(cleanedText);
        setFiltroTurno(true);

    }else{
      setTurno(null);
      setFiltroTurno(false);
      setHorarios([]);
    }
  };
  
  const Item = ({ establecimiento, cancha, canchaId, horario, precioTurno }) => (
    <View style={colorScheme == 'dark' ? styles.itemDark : styles.item}>
      <Pressable  onPress={() => {setModalVisible(true); setHoraReserva(horario); setCancha(cancha); setCanchaId(canchaId); setEstablecimiento(establecimiento); setPrecioTurno(precioTurno)}}>
        <View style={colorScheme == 'dark' ? styles.datosDark : styles.datos}>
          <Text style={colorScheme == 'dark' ? styles.titleDark : styles.title} numberOfLines={1} ellipsizeMode="tail">{establecimiento}</Text>
          <Text style={colorScheme == 'dark' ? styles.canchaDark : styles.cancha}>Cancha {cancha}</Text>
          <Text style={colorScheme == 'dark' ? styles.horarioDark : styles.horario}>{horario} Hrs</Text>
        </View>
      </Pressable>
    </View>
  );

  useFocusEffect(useCallback(()=>{
    setHorarios([]);
    setTurno(null);
  },[]));
  return (
    <>
    <View style={{marginBottom: 20}}>
      <View style={styles.switch}>
        <Switch
          trackColor={{false: '#81b0ff', true: '#81b0ff'}}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
        <Text style={colorScheme == 'dark' ? styles.textDark : styles.text}>{!deporte ? futbol : padel}</Text>
      </View>
      <View style={ colorScheme == 'dark' ? styles.inputDarkText : styles.inputText}>
        <TextInput 
          value={turno}
          onChangeText={handleChange}
          keyboardType="numeric"
          maxLength={2}
          placeholder="Hs"
          placeholderTextColor={colorScheme == 'dark' ? '#ECEDEE': 'gray'}
          onFocus={() => setIsFocused(true)}
          style={{
          textAlign: 'center',
          height: 40,
          borderWidth: isFocused ? 2 : 1,
          borderRadius: 5,
          padding: 6,
          width: 100,
          fontSize: 15,
          color: colorScheme == 'dark' ? '#ECEDEE' :'gray',
          borderColor: isFocused ? Colors.btn_defaultprimary : 'gray',
  }    }  

        />
        <Text style={{color:colorScheme == 'dark' ? Colors.white : Colors.light.text }}>Ingrese un horario</Text>
      </View>
    </View>
    <BookingModal showModalSpinner={showSpinner} modalVisible={modalVisible} onConfirm={Reservar} onClose={()=> setModalVisible(false)}
      establecimiento={establecimiento} cancha={cancha} horaReserva={horaReserva} precioTurno={precioTurno} />
    <View style={styles.container}>
      <View style={{backgroundColor: colorScheme == 'dark'? '#11181C' : '#e6e6e6', paddingBottom: 10}}>
        <CalendarPicker
          onDateChange={onDateChange}
          minDate={minDate}
          maxDate={maxDate}
          weekdays={["D","L","M","M","J","V","S"]}
          months={["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"]}
          nextTitle={">"}
          previousTitle={"<"}
          monthTitleStyle={colorScheme == 'dark' ? styles.calendarDarkHeader : styles.calendarHeader}
          yearTitleStyle={colorScheme == 'dark' ? styles.calendarDarkHeader : styles.calendarHeader}
          textStyle={colorScheme == 'dark' ? styles.calendarDarkBody : styles.calendarBody}
          selectMonthTitle={""}
          selectYearTitle={""}
          selectedDayStyle={{ backgroundColor: '#5dd93b' }}
        />
      </View>
      <View style={styles.buscar}>
        <Button mode='contained'
          buttonColor={Colors.btn_defaultprimary}
          disabled={deshabilitar}
          onPress={() => getTurnos()}
        >Buscar</Button>
      </View>
      <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {horarios == "" ?
          <Text style={styles.sinDatos}>No hay turnos disponibles</Text> :
          <FlatList
            data={horarios}
            renderItem={({ item }) =>
              <Item 
                establecimiento={item.establecimiento} 
                cancha={item.cancha} 
                canchaId={item.canchaId}
                horario={item.horario} 
                key={item.id}
                precioTurno={item.precioTurno}
              />
            }
            keyExtractor={item => item.id}
          />
        }
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  </>)

};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 15,
  },
  item: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'lightblue',
    height: 50,
    marginVertical: 5,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3
  },
  itemDark: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#537C97',
    height: 50,
    marginVertical: 5,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3
  },
  datos:{
     flexDirection: 'row',
     justifyContent: 'center',
  },
  datosDark:{
     flexDirection: 'row',
     justifyContent: 'center',
     color: Colors.dark.text
  },
  title:{
    fontSize: 16,
    marginLeft: 10,
    maxWidth: 120,
    minWidth: 120
  },
  titleDark:{
    fontSize: 16,
    marginLeft: 10,
    maxWidth: 120,
    minWidth: 120,
    color: Colors.dark.text
  },
  horario:{
    fontSize: 16,
    marginLeft: 10,
     flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  cancha:{
    fontSize: 16,
    marginLeft: 10,    
     flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  horarioDark:{
    fontSize: 16,
    marginLeft: 10,
     flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
    color: Colors.dark.text
  },
  canchaDark:{
    fontSize: 16,
    marginLeft: 10,    
     flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
    color: Colors.dark.text
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalView: {
    height: 260,
    width: 230,
    paddingTop: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
  },
  modalDarkView: {
    height: 260,
    width: 230,
    paddingTop: 20,
    backgroundColor: '#b6b3b3ff',
    borderRadius: 20,
    elevation: 5,
  },
  modalText: {
    fontSize: 18,
    paddingBottom: 15,
    alignSelf: 'center'
  },
  modalBody: {
    borderTopWidth: 1, 
    borderTopColor: '#CCCCCC',
    paddingTop: 15
  },
  modalDesc: {
    paddingBottom: 10,
    alignSelf: 'center'
  },
  calendarHeader:{
    color: 'black', 
    fontSize: 18, 
    fontWeight: 'bold'
  },
  calendarDarkHeader:{
    color: '#ECEDEE', 
    fontSize: 18, 
    fontWeight: 'bold'
  },
  calendarBody:{
    color: 'black', 
    fontSize: 14, 
    fontWeight: '500'
  },
  calendarDarkBody:{
    color: '#ECEDEE', 
    fontSize: 14, 
    fontWeight: '500'
  },
  switch:{
    alignItems: 'flex-start',
    paddingLeft: 30
  },
  text:{
    paddingLeft: 7,
    color: 'gray'
  },
  textDark:{
    paddingLeft: 7,
    color: '#ECEDEE'
  },
  header:{    
    flexDirection: 'row'
  },
  inputText: {
    flex: 1,
    position: 'absolute',
    alignSelf: 'flex-end',
    paddingRight: 30,
    paddingTop: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },  
  inputDarkText: {
    flex: 1,
    position: 'absolute',
    alignSelf: 'flex-end',
    paddingRight: 30,
    paddingTop: 18,
    color: '#ECEDEE',
    alignItems: 'center',
    justifyContent: 'center'
  },  
  buscar:{    
    marginVertical: 15,
    marginHorizontal: 100,
    marginBottom:0
  },
  btnReserva: {
    color: 'white',
    padding: 10,
    backgroundColor: '#73a83e',
    marginVertical: 5,
    borderRadius: 10,
    elevation: 3
  },
  btnClose: {
    padding: 10,
    backgroundColor: 'lightgray',
    marginVertical: 5,
    borderRadius: 10,
    elevation: 3,
    marginRight: 20
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 25,
    alignSelf: 'center'
  },
  sinDatos:{
    alignSelf: 'center',
    margin: 10,
    fontSize: 20,
    color: '#c4c4c4'
  }
});

const mapStateToProps = (state) => {
  const { tokenStore } = state;
  return { tokenStore }
};
const mapDispatchToProps = (dispatch) => {
  return {
    eliminar: () => {
      dispatch(eliminarToken())
    },
    accion: () =>{
      dispatch(accion())
    }
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(ReservaDiaria);