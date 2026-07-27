import { useColorScheme } from '@/hooks/use-color-scheme';
import { DeportesEnum } from '@/utils/enums/DeportesEnum';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useContext, useEffect, useState } from 'react';
import { Animated, Image, Linking, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import { IconButton } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BotonCargarMas from '../../components/buttons/botonCargarMas';
import Spinner from '../../components/utils/spinner';
import { Colors } from "../../constants/theme";
import { useCanchas } from '../../context/CanchaContext';
import { DeporteContext } from '../../context/DeporteContext';
import { SnackbarContext } from '../../context/SnackbarContext';
const perfil = require('../../assets/img/logoEstablecimiento.png')

const DeportePagina = () => {
  const [establecimientos, SetEstablecimiento] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const { getListCanchas, likeCancha } = useContext(DeporteContext);
  const router = useRouter();
  const { deporte } = useLocalSearchParams();
  const { setCanchas, deportId, setDeportId } = useCanchas();
  const { showSnackbar } = useContext(SnackbarContext);  
  const colorScheme = useColorScheme();

  useEffect(() => {    
    if (deporte) {
      setDeportId(deporte);
    }
  }, [deporte]);

  const borderColor = (deportId == DeportesEnum.FÚTBOL) ? '#9edeac' :  '#a6d4e0';
 
  const handleLike = (establecimientoId)=>{
    const itemEstablecmiento = establecimientos.find((elem) => elem.id === establecimientoId);
    itemEstablecmiento.meGusta = !itemEstablecmiento.meGusta;
    let megusta = itemEstablecmiento.meGusta;
     Animated.sequence([
      Animated.timing(itemEstablecmiento.scaleValues, {
        toValue: 1.2,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(itemEstablecmiento.scaleValues, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    SetEstablecimiento([...establecimientos]);

    getMeGusta(establecimientoId, megusta );
  }

  const openMapLink = (url) => {
    if (url != null && url != ''){
      Linking.openURL(url).catch(err => {
        console.error('No se pudo abrir el enlace:', err);
      });
    }
  }

  const Item = ({ title, id, direccion, canchas, meGusta, logo, scaleValues, linkUbicacion }) => {
    return(
    <>
      <Pressable 
        style={[styles.item, {borderBottomColor: borderColor}]} 
        onPress={async()=>await redirectToCancha(title, id, canchas)} >
        <View>
          <View style={styles.imageContainer}>
          {logo != "" ?
            <Image source={{uri: logo}} style={styles.image} resizeMode='contain' /> :
            <Image source={perfil} style={styles.image} />
          }
          </View>  
        </View>
        <View style={{flex: 1}}>
          <Text style={ colorScheme == 'dark' ? styles.titleItemDark : styles.title} numberOfLines={2}
  ellipsizeMode="tail">{title}</Text>
          <Text style={ colorScheme == 'dark' ? styles.direccionItemDark : styles.direccion}>{direccion}</Text>
        </View>        
      </Pressable>

      <View style={styles.icon}>
        <Pressable onPress={() => openMapLink(linkUbicacion)}>
            <IconButton icon="map-marker" size= {22} iconColor={Colors.bluelite} />
        </Pressable>
        <Pressable onPress={() => handleLike(id)} style={{marginTop: -15}} >
          <Animated.View style={{transform: [{scale: scaleValues }]}}>
            <IconButton icon="heart" size={22} iconColor={meGusta ? '#d62727' : 'lightgray'} />
          </Animated.View>
        </Pressable>
      </View>
    </>
  )};

  const getMeGusta = async(id, megusta) => {
    if (megusta != null) {
      const body = {establecimientoId: id, estado: megusta }
      const response = await likeCancha(body);
      
      if (response.status){
        showSnackbar('Liked!')
      }
    }
  };

  async function getCanchas(deporteReq) {
    
    const body = { filter: {deporteId : deporteReq}, page: page, pageSize: 5};
    if (body.filter.deporteId != null && !showSpinner){
      setShowSpinner(true);
      const res = await getListCanchas(body);    
      if (res?.status === 200){
        SetEstablecimiento(prev =>{
            const existingIds = new Set(prev.map(item => item.id));
            const nuevos = res.data.data
              .filter(({ id }) => !existingIds.has(id)) // solo los que no están ya
              .map(({ id, nombre, direccion, descripcion, canchas, meGusta, logo, linkUbicacion }) => {
                let previewUrl = null;
                if (logo) {
                  previewUrl = logo.startsWith('data:')
                    ? logo
                    : 'data:image/jpeg;base64,' + logo;
                }
                return {
                  id,
                  nombre,
                  direccion,
                  descripcion,
                  canchas,
                  meGusta,
                  logo: previewUrl,
                  linkUbicacion,
                  scaleValues: new Animated.Value(1)
                };
              });
  
            return [...prev, ...nuevos];});
            setTotalCount(res.data.totalCount);
      }
      setShowSpinner(false);

    }
  };

//   useEffect(() => {
//     const fetch = async () => {
//     await getCanchas(deporte);
//     setRefreshing(false);
//   };
//   fetch();
// }, [page]);
 
  const onRefresh = useCallback(() => {
    if (refreshing) return;
  setRefreshing(true);
  try{
    if (page === 0) {
      getCanchas(deporte);
    } else {
      setPage(0);
    }
  }finally{
    setRefreshing(false);
  }
}, [refreshing, page, deporte]);

useFocusEffect(useCallback(() => {  
  SetEstablecimiento([]);
    let isActive = true;
    const fetchData = async () => {
      if (isActive) {
        await getCanchas(deporte);
        setRefreshing(false);
      }
    };
    fetchData();
    return () => {
      isActive = false;
    };
  }, [deporte, page])
);
 
 
  const setNextPage =()=>{ setPage(prev => prev ===0? prev +1 : 0) }
  
  const redirectToCancha =async (title, id, canchas)=>{
    setCanchas([]);
    await new Promise((resolve)=>{
      setCanchas(canchas);
      setTimeout(resolve,50);
    }).finally(()=> router.push({ pathname: 'cancha', params: {title, id, deporte}}));    
  }

  return (<>
    {!showSpinner ? 
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <GestureHandlerRootView>
          <FlatList data={establecimientos}
            renderItem={({ item }) => (
              <Item
                title={item.nombre?.toUpperCase()}
                id={item.id}
                direccion={item.direccion}
                descripcion={item.descripcion}
                canchas={item.canchas}
                meGusta={item.meGusta}
                logo={item.logo}
                linkUbicacion={item.linkUbicacion}
                scaleValues={item.scaleValues}
              />
            )}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
              <Text style={[colorScheme == 'dark' ? styles.tituloDark : styles.titulo]}>
                {Object.keys(DeportesEnum).find(key => DeportesEnum[key] == deportId)}
              </Text>
            }
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['lightblue', 'blue', 'green']}/>
            }
          />
        </GestureHandlerRootView>
      </SafeAreaView>
    </SafeAreaProvider>
     :    
    <Spinner isShowSpinner={showSpinner} />}
    {(Array.isArray(establecimientos) && establecimientos.length < totalCount) && <BotonCargarMas onPress={setNextPage} />}
      </>
  );
}

const styles = StyleSheet.create({
  titulo: {
    backgroundColor: '#f1f0f1',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    margin: 20,
    fontSize: 25,
    fontWeight: 'bold',
    fontStyle: 'italic'
  },
  tituloDark: {
    backgroundColor: '#151718',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    margin: 20,
    fontSize: 25,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#ECEDEE'
  },
  container: {
    flex: 1,
    paddingBottom: 20
  },
  item: {
    height: 80,
    marginVertical: 5,
    marginHorizontal: 16,
    padding: 10,
    borderBottomWidth: 1.5,
    opacity: 0.8,
    flexDirection: 'row'
  },
  title: {
    fontSize: 18,
    paddingLeft: 20,
    fontWeight: '400',
    paddingEnd: 10
  },
  titleItemDark: {
    fontSize: 18,
    paddingLeft: 20,
    fontWeight: '400',
    paddingEnd: 10,
    color: '#ECEDEE'
  },
  direccion: {
    margin: 7,
    color: 'gray',
    marginHorizontal: 20,
  },
  direccionItemDark: {
    margin: 7,
    color: '#ECEDEE',
    marginHorizontal: 20,
  },
  imageContainer: {
    width: 40,
    height: 40,
    backgroundColor: 'lightgray',
    borderRadius: 5
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 5
  },
  icon: {
    position: 'absolute',
    right: 5,
    top: 0,
    flexDirection: 'column',
    alignItems: 'center',
  },
  }
);

export default DeportePagina;
