import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Colors } from '../../constants/theme';

const { width, height } = Dimensions.get('window');
const Logo = ({ texto }) => {

  const colorScheme = useColorScheme();
  return (
    <View style={styles.logo}>
      <View><Image source={require('../../assets/img/logo.png')} resizeMode="contain" style={styles.img} /></View>
      <View><Text style={colorScheme == 'dark' ? styles.headerDark : styles.header}>{texto}</Text></View>
    </View>
  )
}

const styles = StyleSheet.create({
  logo: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  header: {
    fontSize: width * 0.07,
    marginBottom: 1,
    marginLeft: width * 0.05,
    width: width * 0.4,
  },
  headerDark: {
    fontSize: width * 0.07,
    marginBottom: 1,
    marginLeft: width * 0.05,
    color: Colors.dark.text,
    width: width * 0.4,
  },
  img: {
    width: width * 0.2,
    aspectRatio: 0.8,
    resizeMode: 'contain'
  }
});

export default Logo;