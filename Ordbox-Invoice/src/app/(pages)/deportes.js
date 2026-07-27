import { useColorScheme } from '@/hooks/use-color-scheme';
import { DeportesEnum } from '@/utils/enums/DeportesEnum';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  ImageBackground,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { connect } from 'react-redux';
import BotonCargarMas from '../../components/buttons/botonCargarMas';
import { SnackbarContext } from '../../context/SnackbarContext';

const imagenes=[{deporteId:1, img: require('../../assets/img/futbol.jpg')}, {deporteId:2, img: require('../../assets/img/padel.jpg')}];
const { width, height } = Dimensions.get('window');

const deportes = () => { 
  
  const { showSnackbar } = useContext(SnackbarContext);
  const { width: windowWidth } = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const {pagina} = useLocalSearchParams();
  const colorScheme = useColorScheme();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {setRefreshing(false)}, 2000)    
  }, []);
  
  useEffect(() => {
    if (pagina == 'Signin'){
    showSnackbar('Bienvenido');}
  }, []);

  const redirect = (deporteId)=>{
    router.push({
      pathname: 'deportePagina',
      params: { deporte: deporteId }
    });
  }

    return (<><SafeAreaProvider>        
    <SafeAreaView style={{flex: 1}}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['lightblue', 'blue', 'green']}/>
        }
      >
        <Text style={colorScheme == 'dark' ? styles.tituloDark : styles.titulo}>DEPORTES</Text>
        <SafeAreaProvider>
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
                {imagenes.map(({deporteId, img}) => {
                  return (
                    <TouchableOpacity 
                        key={deporteId} 
                        onPress={() => redirect(deporteId)
                      }>
                        <View style={{ width: windowWidth, height: 250 }} >
                        <ImageBackground source={img} style={styles.card}>
                            <View style={styles.textContainer}>
                                <Text style={styles.infoText}>
                                {(deporteId == DeportesEnum.FÚTBOL) ? "Fútbol" :  "Pádel"}
                                </Text>
                            </View>
                        </ImageBackground>
                        </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              <View style={styles.indicatorContainer}>
                {imagenes.map(({deporteId, img}) => {
                    const width = scrollX.interpolate({
                    inputRange: [
                        windowWidth * (deporteId - 1),
                        windowWidth * deporteId,
                        windowWidth * (deporteId + 1)
                    ],
                    outputRange: [8, 16, 8],
                    extrapolate: "clamp"
                    });
                    return (
                    <Animated.View
                        key={deporteId}
                        style={[styles.normalDot, { width }]}
                    />
                    );
                })}
              </View>
            </View>
          </SafeAreaView>
        </SafeAreaProvider>
      </ScrollView>
    </SafeAreaView>
    <View style={{bottom: 50}}>
      <BotonCargarMas onPress={()=> router.replace({pathname: 'reservaDiaria'})} title={'RESERVAR'} />
    </View>
    </SafeAreaProvider>
    </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 6,
        alignItems: "center",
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
        paddingTop: 10,
        fontSize: 25,
        fontWeight: 'bold',
        fontStyle: 'italic'
      },
      tituloDark: {
        backgroundColor: '#0a0a0aff',
        paddingHorizontal: 10,
        borderRadius: 10,
        margin: 10,
        paddingTop: 10,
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
        paddingVertical: width * 0.02,
        borderRadius: 5
      },
      infoText: {
        color: "white",
        fontSize: width * 0.045,
        lineHeight: width * 0.055,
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
  const { tokenStore } = state
  return { tokenStore }
};

export default connect(mapStateToProps)(deportes);