import { useColorScheme } from '@/hooks/use-color-scheme';
import { DeportesEnum } from '@/utils/enums/DeportesEnum';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { connect } from 'react-redux';
import { useCanchas } from '../../context/CanchaContext';
import { ImagesDefaults } from '../../styles';

const Cancha = () => {
  const [cancha, setCancha]= useState(null);
  const [imagenes, setImagenes]= useState(null);
  const { title, id, deporte } = useLocalSearchParams();
  const scrollX = useRef(new Animated.Value(0)).current;
  const { width: windowWidth } = useWindowDimensions();
  const router = useRouter();
  const {canchas, setCanchas} = useCanchas(); 
  const colorScheme = useColorScheme();
  const establecimiento = title.toUpperCase();
           
  useEffect(() => {
  if (canchas && canchas.length > 0) {
    setCancha(canchas);

    const nuevasImagenes = canchas.map(({ id, fotoCancha, numeroCancha, deporteType, deporteId, precioTurno }) => {
      let previewUrl = null;

      if (fotoCancha) {
        previewUrl = fotoCancha.startsWith('data:')
          ? fotoCancha
          : `data:image/jpeg;base64,${fotoCancha}`;
      }

      return {
        id,
        url: previewUrl,
        text: numeroCancha,
        deporteType,
        deporteId,
        precioTurno
      };
    });

    setImagenes(nuevasImagenes);
  }
}, [canchas]);
  
     
    return (
        <SafeAreaProvider>
        <SafeAreaView>
      <ScrollView>
        <Text style={colorScheme == 'dark' ? styles.tituloDark : styles.titulo}>{establecimiento}</Text>
        <SafeAreaView style={styles.container}>
          <View style={styles.scrollContainer}>
            <ScrollView
              horizontal={true}
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={Animated.event([
              {
                nativeEvent: {
                  contentOffset: {
                    x: scrollX
                  }
                }
              }],
              { useNativeDriver: false })}
              scrollEventThrottle={1}
            >
              {imagenes != null ? imagenes.map(({id, url, text, deporteId, deporteType, precioTurno}) => {
                return (
                  <TouchableOpacity 
                      key={id} 
                      onPress={() =>  router.push({pathname: 'reserva', params:{id, establecimiento, text, precioTurno} }) }
                    >
                      <View style={{ width: windowWidth, height: 250 }} >
                      <ImageBackground source={url ? {uri:url} : ImagesDefaults.default } style={styles.card}>
                          <View style={styles.textContainer}>
                              <Text style={styles.infoText}>
                              Cancha {text} {(deporteType != null && deporteId != null && deporteId == DeportesEnum.FÚTBOL) ? `Futbol ${deporteType}` : null}
                              </Text>
                          </View>
                      </ImageBackground>
                      </View>
                  </TouchableOpacity>
                );
              }) : <></>}
            </ScrollView>
            <View style={styles.indicatorContainer}>
              {imagenes != null ? imagenes.map(({id}) => {
                  const width = scrollX.interpolate({
                  inputRange: [
                      windowWidth * (id - 1),
                      windowWidth * id,
                      windowWidth * (id + 1)
                  ],
                  outputRange: [8, 16, 8],
                  extrapolate: "clamp"
                  });
                  return (
                  <Animated.View
                      key={id}
                      style={[styles.normalDot, { width }]}
                  />
                  );
              }) : <></>}
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </SafeAreaView>
          
       </SafeAreaProvider>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 6,
        alignItems: "center",
        //justifyContent: "center"
        paddingTop: 120
      },
      scrollContainer: {
        height: 300,
        alignItems: "center",
        justifyContent: "center"
      },
      titulo: {
        backgroundColor: '#f1f0f1',
        paddingHorizontal: 10,
        borderRadius: 10,
        margin: 10,
        paddingTop: 20,
        fontSize: 25,
        fontWeight: 'bold',
        fontStyle: 'italic'
      },
      tituloDark: {
        backgroundColor: '#0a0a0aff',
        paddingHorizontal: 10,
        borderRadius: 10,
        margin: 10,
        paddingTop: 20,
        fontSize: 25,
        fontWeight: 'bold',
        fontStyle: 'italic',
        color: '#ECEDEE'
      },
      card: {
        flex: 1,
        marginVertical: 4,
        marginHorizontal: 10,
        borderRadius: 10,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "flex-end"
      },
      textContainer: {
        backgroundColor: "rgba(0,0,0, 0.7)",
        width: '100%',
        alignItems:"center",
        paddingVertical: 8,
        borderRadius: 5
      },
      infoText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
      },
      normalDot: {
        height: 8,
        width: 8,
        borderRadius: 4,
        backgroundColor: "silver",
        marginHorizontal: 4
      },
      indicatorContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
      }
  });
  const mapStateToProps = (state) => {
    const { tokenStore } = state;
    return { tokenStore }
  };
export default connect(mapStateToProps) (Cancha);