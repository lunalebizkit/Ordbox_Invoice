import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BookingModal from '../../components/bookingmodal/BookingModal';
import Spinner from '../../components/utils/spinner';
import { Colors } from '../../constants/theme';
import { DeporteContext } from '../../context/DeporteContext';
const Reserva = () => {

  const dateNow = new Date();
  const minDate = dateNow.setDate(dateNow.getDate());
  const maxDate = dateNow.setDate(dateNow.getDate() + 60);
  const { id, establecimiento, text, precioTurno } = useLocalSearchParams();
  const [date, setDate] = useState(null);
  const [horarios, setHorarios] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [horaReserva, setHoraReserva] = useState(null);  
  const [showSpinner, setShowSpinner] = useState(false);
  const [showModalSpinner, setShowModalSpinner] = useState(false);  
  const onDateChange = (date) => setDate(new Date(date));
  const { reservarCancha, getTurno } = useContext(DeporteContext);
  const router = useRouter();  
  const colorScheme = useColorScheme();

  async function reservar() {
    setShowModalSpinner(true);

    const body = {
      id: 0,
      canchaId: id,
      personaId: 0,
      reservaDia: date,
      reservaHora: horaReserva,
      reservaEstado: 1
    };

    const response = await reservarCancha(body);
    if (response?.status === 200){
      router.replace('deportes');
      setModalVisible(!modalVisible);
      setDate(new Date(Date.now()));
      setShowModalSpinner(false);
    }
  };
 
  async function getTurnos() {
    if (date != null){
    setShowSpinner(true);
    const body = { canchaId: id, CanchaReserva: date };
    const response = await getTurno(body);

    if (response?.status === 200){
      setHorarios(response.data.map((data, index) => {
        return { id: index, title: data }
      }));
    }
    setShowSpinner(false);
    }
  };

  const Item = ({ title }) => (
    <View style={colorScheme == 'dark' ? styles.itemDark : styles.item}>
      <Pressable  onPress={() => {setModalVisible(true); setHoraReserva(title)}}>
        <Text style={ colorScheme == 'dark' ? styles.titleDark : styles.title}>{title}Hrs</Text>
      </Pressable>
    </View>
  );

  useEffect(() => {    
   getTurnos()
  }, [date]);

  useFocusEffect(useCallback(()=>{setHorarios(null); setDate(null)},[]));
  return (
    <>
      <BookingModal showModalSpinner={showModalSpinner} modalVisible={modalVisible} onConfirm={reservar} onClose={()=> setModalVisible(false)}
      establecimiento={establecimiento} cancha={text} horaReserva={horaReserva} precioTurno={precioTurno} />
    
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
            textStyle={colorScheme == 'dark' ? styles.calendarDarkBody :styles.calendarBody}
            selectMonthTitle={""}
            selectYearTitle={""}
            selectedDayStyle={{ backgroundColor: '#5dd93b' }}
          />
        </View>
        <SafeAreaProvider>
          { showSpinner ?
          <Spinner isShowSpinner={showSpinner} />
            :
            <SafeAreaView style={styles.container}>
              { Array.isArray(horarios) && horarios.length > 0 ?
              <FlatList
                data={horarios}
                renderItem={({ item }) =>
                  <Item title={item.title} id={item.id}/>
                }
                keyExtractor={item => item.id}
              /> :
              <View>
                <Text style={styles.sinDatos}>{ horarios === null ? 'Seleccione un día' : 'No hay horarios disponibles'}</Text>
              </View>}
            </SafeAreaView>
          }
        </SafeAreaProvider>
      </View> 
    </>
  )
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 25,
    alignItems: 'center'
  },
  item: {
    padding: 16,
    backgroundColor: 'lightblue',
    marginVertical: 5,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
    width: 200
  },
  itemDark: {
    padding: 16,
    backgroundColor: Colors.btn_dark_color,
    marginVertical: 5,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
    width: 200
  },
  title:{
    fontSize: 16,
    textAlign: 'center'
  },
  titleDark:{
    fontSize: 16,
    textAlign: 'center',
    color: Colors.dark.text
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
  desplegable: {
    alignSelf: 'flex-end'
  },  
  sinDatos:{
    alignSelf: 'center',
    margin: 10,
    fontSize: 20,
    color: '#c4c4c4'
  }
});

export default Reserva;