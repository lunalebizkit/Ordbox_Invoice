import { useColorScheme } from '@/hooks/use-color-scheme';
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';
import Spinner from "../utils/spinner";
const { width, height } = Dimensions.get('window');
const BookingModal = ({ showModalSpinner,
    modalVisible,
    onConfirm,
    onClose,
    establecimiento,
    cancha,
    horaReserva,
    precioTurno }) => {
    const colorScheme = useColorScheme();
    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={modalVisible}
            onRequestClose={onClose}
        >
            <View style={styles.modalCenteredView}>
                <View style={colorScheme == 'dark' ? styles.modalDarkView : styles.modalView}>
                    <Text style={styles.modalText}>Reserva</Text>
                    {showModalSpinner ?
                        <Spinner isShowSpinner={showModalSpinner} />
                        : <>
                            <View style={styles.modalBody}>
                                <Text style={styles.modalDesc}>{establecimiento}</Text>
                                <Text style={styles.modalDesc}>Cancha {cancha}</Text>
                                <Text style={styles.modalDesc}>Turno {horaReserva} Hs.</Text>
                                <Text style={styles.modalDesc}>Precio del turno ${precioTurno}</Text>
                            </View>
                            <View style={styles.modalButtons}>
                                <Pressable onPress={onClose}>
                                    <Text style={styles.btnClose}>Cancelar</Text>
                                </Pressable>
                                <Pressable onPress={onConfirm}>
                                    <Text style={styles.btnReserva}>Confirmar</Text>
                                </Pressable>
                            </View>
                        </>}
                </View>
            </View>
        </Modal>
    )
}
const styles = StyleSheet.create({
    modalCenteredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalView: {
        minHeight: height * 0.3,
        width: width * 0.6,
        paddingTop: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        elevation: 9,
    },
    modalDarkView: {
        minHeight: height * 0.3,
        width: width * 0.6,
        paddingTop: 20,
        backgroundColor: '#b6b3b3ff',
        borderRadius: 20,
        elevation: 5,
    },
    modalText: {
        fontSize: width * 0.045,
        lineHeight: width * 0.055,
        paddingBottom: 15,
        alignSelf: 'center',
        fontWeight: '600'
    },
    modalBody: {
        borderTopWidth: 1,
        borderTopColor: '#CCCCCC',
        paddingTop: 15,
        alignItems: 'center'
    },
    modalDesc: {
        paddingBottom: 10,
        alignSelf: 'center',
        flexWrap: 'wrap',
    },
    modalButtons: {
    flexDirection: 'row',
    marginTop: 25,
    alignSelf: 'center'
  },btnReserva: {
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
});
export default BookingModal;