import { useColorScheme } from '@/hooks/use-color-scheme';
import { EstadoReservaEnum } from '@/utils/enums/EstadoReservaEnum';
import { useFocusEffect } from 'expo-router';
import * as FileSystem from 'expo-file-system/legacy';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  Animated, Modal,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Button, Chip } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BotonCargarMas from '../../components/buttons/botonCargarMas';
import Spinner from '../../components/utils/spinner';
import { Colors } from "../../constants/theme";
import { DeporteContext } from '../../context/DeporteContext';
import { SnackbarContext } from '../../context/SnackbarContext';

const MiReservaLista = () => {
  const [misReservas, setMisReservas] = useState([]);
  const [modalConfirmarVisible, setModalConfirmarVisible] = useState(false);
  const [modalCancelarVisible, setModalCancelarVisible] = useState(false);
  const [reservaId, setReservaId] = useState(null);
  const [showSpinner, setShowSpinner] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const { getMisReservas, setCancelarMiReserva, setConfirmarMiReserva } = useContext(DeporteContext);
  const { showSnackbar } = useContext(SnackbarContext);
  const [base64Data, setBase64Data] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [alias, setAlias] = useState(null);  
  const colorScheme = useColorScheme();

  async function MiReserva() {
    const response = await getMisReservas(page);

    if (response?.status == 200) {
      if (response?.data?.misReservas.length > 0) {
        setMisReservas(prev => {
          const existingIds = new Set(prev.map(item => item.id));
          const nuevos = response.data.misReservas
            .filter(({ id }) => !existingIds.has(id))
            .map(({ id, reserva, cancha, hora, estado, deporte, deporteId, alias }) => {
              return {id, reserva, cancha, hora, estado, deporte, deporteId, alias};
            });
          return [...prev, ...nuevos];
        });
        setTotalCount(response.data.total);
      }
    }
  };

  const cancelarReserva = async (id) => {
    try {
      setShowSpinner(true);
      const response = await setCancelarMiReserva(id);

      if (response?.data === true) {
        setMisReservas(prev => prev.filter(item => item.id !== id));        
        setTotalCount(prev => prev -1);
        showSnackbar('Reserva Cancelada!');
      } else {
        showSnackbar('No se pudo Cancelar la reserva.');
      }
    } catch (error) {
      showSnackbar('Ocurrió un problema!. No se pudo cancelar la reserva.');
    } finally {
      setReservaId(null);
      setAlias(null);
      setShowSpinner(false);
      setModalCancelarVisible(!modalCancelarVisible);
    }
  }

  const confirmarReserva = async (id) => {
    if (reservaId != null) {
      try {
        setShowSpinner(true);
        const request = { reservaId: id, comprobante: base64Data }
        const response = await setConfirmarMiReserva(request);

        if (response.data === true) {
          setMisReservas(prev => prev.map(item => item.id == id ? { ...item, estado: EstadoReservaEnum.Confirmado } : item));
          showSnackbar('Reserva Confirmada!');

        } else {
          showSnackbar('No se pudo confirmar la reserva.');
        }
      } catch (error) {
        showSnackbar('Ocurrió un problema!. No se pudo confrimar la reserva.');
      } finally {
        setReservaId(null);
        setShowSpinner(false);
        setBase64Data(null);
        setFileName(null);
        setAlias(null);
        setModalConfirmarVisible(!modalConfirmarVisible);
      }
    }
  };

  const onRefresh = useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    if (page === 0) {
      setMisReservas([]);
      MiReserva();
    } else {
      setPage(0);
    }
    setRefreshing(false);
  }, [refreshing, page]);

  useEffect(() => {
    MiReserva();
  }, [page]);

  useFocusEffect(
    useCallback(() => {
      MiReserva();
    }, [])
  );

  const Item = ({ title, hora, reserva, id, estado, deportes, alias }) => (
    <View style={styles.item}>
      <View style={styles.leftContent}>
        <Text style={colorScheme == 'dark' ? styles.fechaDark : styles.fecha}>{reserva}</Text>
        <Text style={colorScheme == 'dark' ? styles.nombreCanchaDark : styles.nombreCancha}>{title}</Text>
        <Text style={colorScheme == 'dark' ? styles.fechaDark : styles.fecha}>{hora}Hs</Text>
      </View>
      <View style={styles.chipContent}><Chip mode='outlined' textStyle={{ fontSize: 10, color: colorScheme == 'dark' ? Colors.dark.text : '#080808c6' }} style={{ backgroundColor: '#ffffff2c', borderColor: '#33313121' }}>{deportes}</Chip>
      </View>
      <View style={styles.rightButtons}>
        <View style={styles.buttonWrapperConfirm}>
          <Button mode={'contained'} disabled={estado == EstadoReservaEnum.Confirmado ?? true} onPress={() => { setModalConfirmarVisible(true); setReservaId(id); setAlias(alias) }} labelStyle={{ fontSize: 12, color: Colors.dark.text}} buttonColor={Colors.btn_defaultprimary}>Confirmar</Button>
        </View>
        <View style={styles.buttonWrapperCancel}>
          <Button mode={'contained'} disabled={estado == EstadoReservaEnum.Confirmado ?? true} buttonColor={Colors.btn_defaultsecondary} labelStyle={{ fontSize: 12, color: Colors.dark.text }} onPress={() => { setReservaId(id); setModalCancelarVisible(true) }}>Cancelar</Button>
        </View>
      </View>
    </View>
  );

  return (<SafeAreaProvider><View style={styles.container}>
    {/* Modal para Confirmacion de reserva */}
    <Modal
      animationType='fade'
      transparent={true}
      visible={modalConfirmarVisible}
      onRequestClose={() => setModalConfirmarVisible(!modalConfirmarVisible)}
    >
      <View style={styles.centeredView}>
        <View style={colorScheme == 'dark' ? styles.modalDarkView : styles.modalView}>
          <Text style={styles.modalText}>Confirmar reserva</Text>
          <View style={styles.modalBody}>
            <Text style={styles.modalDesc}>Confirmá tu reserva adjuntando el comprobante.</Text>
            <View style={styles.buttonWrapperComprobante}>
              <Text style={{ alignSelf: 'center', marginBottom: 10, fontWeight: '600' }}>ALIAS:</Text>
              <Text selectable style={{ alignSelf: 'center', marginBottom: 10 }}>{alias}</Text>
              <Button icon="camera" style={{ paddingHorizontal: 2, borderRadius: 6 }} mode={'contained'} onPress={pickAndConvertFile} labelStyle={{ fontSize: 12 }} buttonColor={Colors.btn_defaultprimary}>Cargar comprobante</Button>
              {fileName && <Text ellipsizeMode="tail" style={{ maxWidth: 150, maxHeight: 50 }}>Archivo: {fileName}</Text>}

            </View>
          </View>
          {showSpinner ? <Spinner isShowSpinner={showSpinner} /> :
            <View style={styles.modalButtons}>
                <Button mode={'contained'} onPress={() => {
                setModalConfirmarVisible(!modalConfirmarVisible);
                setBase64Data(null);
                setFileName(null);
              }} style={styles.btnClose}>Cancelar</Button>
              <Button mode={'contained'} disabled={base64Data == null} onPress={() => confirmarReserva(reservaId)}
                style={styles.btnReserva} buttonColor={'#73a83e'}>Confirmar
              </Button>
            </View>}
        </View>
      </View>
    </Modal>
    {/* Modal para Cancelar reserva */}
    <Modal
      animationType='fade'
      transparent={true}
      visible={modalCancelarVisible}
      onRequestClose={() => setModalCancelarVisible(!modalCancelarVisible)}
    >
      <View style={styles.centeredView}>
        <View style={colorScheme == 'dark' ? styles.modalDarkViewCancel : styles.modalViewCancel}>
          <Text style={styles.modalText}>Cancelar reserva</Text>
          <View style={styles.modalBody}>
            <Text style={styles.modalDesc}>¿Está seguro de cancelar reserva?</Text>
          </View>
          {showSpinner ?
            <Spinner isShowSpinner={showSpinner} /> :
            <View style={styles.modalButtons}>
              <Button onPress={() => setModalCancelarVisible(!modalCancelarVisible)}
                style={styles.btnClose} mode={'contained'}>Cancelar
              </Button>
              <Button onPress={() => cancelarReserva(reservaId)} mode={'contained'}
                style={styles.btnReserva} buttonColor={'#73a83e'}>Confirmar
              </Button>
            </View>}
        </View>
      </View>
    </Modal>

    <Text style={[colorScheme == 'dark' ? styles.tituloDark: styles.titulo]}>
      Mis Reservas
    </Text>
    <SafeAreaView style={{flex: 1, margin:10, bottom: 30}}>
    {misReservas.length > 0 ?
      <Animated.FlatList
        data={misReservas}
        renderItem={({ item }) => (
          <Item title={item.cancha} id={item.id} hora={item.hora} reserva={item.reserva} estado={item.estado} deportes={item.deporte} deporteId={item.deporteId} alias={item.alias} />
        )}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['lightblue', 'blue', 'green']} />}
      />
      : <Text style={styles.sinDatos}>Aún no hay reservas</Text>
    }
      </SafeAreaView>
  </View>
    {(Array.isArray(misReservas) && misReservas.length < totalCount) && <BotonCargarMas onPress={() => setPage(page + 1)} />}</SafeAreaProvider>)
};

const styles = StyleSheet.create({
  tituloDark: {
    backgroundColor: Colors.dark.background,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 25,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color:Colors.dark.text
  },
  titulo: {
    backgroundColor: '#f1f0f1',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 25,
    fontWeight: 'bold',
    fontStyle: 'italic'
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#a6d4e0',
    alignItems: 'center',
  },
  leftContent: {
    flex: 1,
    paddingRight: 10,
  },
  chipContent: {
    paddingEnd: 20
  },
  rightButtons: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  buttonWrapperConfirm: {
    marginVertical: 5,
    width: 100,
  },
  buttonWrapperCancel: {
    width: 100,
  },
  buttonWrapperComprobante: {
    width: 175,
    alignSelf: 'center'
  },
  fecha: {
    fontSize: 14,
    color: '#333',
  },
  fechaDark: {
    fontSize: 14,
    color: Colors.dark.text,
  },
  nombreCancha: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  nombreCanchaDark: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 4,
    color: Colors.dark.text
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalView: {
    height: 350,
    width: 250,
    paddingTop: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
  },
  modalDarkView: {
    height: 350,
    width: 250,
    paddingTop: 20,
    backgroundColor: '#b6b3b3ff',
    borderRadius: 20,
    elevation: 5,
  },
  modalViewCancel: {
    height: 230,
    width: 250,
    paddingTop: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
  },
  modalDarkViewCancel: {
    height: 230,
    width: 250,
    paddingTop: 20,
    backgroundColor: '#b6b3b3ff',
    borderRadius: 20,
    elevation: 5,
  },
  modalText: {
    fontSize: 18,
    paddingBottom: 15,
    alignSelf: 'center',
    fontWeight: '600' 
  },
  modalBody: {
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
    paddingTop: 15
  },
  modalDesc: {
    paddingBottom: 10,
    alignSelf: 'center',
    textAlign: 'center'
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 25,
    alignSelf: 'center'
  }, 
  btnReserva: {
    padding: 1,
    marginVertical: 4,
    borderRadius: 10,
    elevation: 2
  },
  btnClose: {
    padding: 1,
    backgroundColor: 'lightgray',
    marginVertical: 4,
    borderRadius: 10,
    elevation: 2,
    marginRight: 20,
  },
  container: {
    top: 10,
    flex: 1,
    bottom: 30
  },
  sinDatos: {
    alignSelf: 'center',
    margin: 50,
    fontSize: 20,
    color: '#c4c4c4'
  }
});
export default MiReservaLista;