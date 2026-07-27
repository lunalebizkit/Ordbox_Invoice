import { Redirect } from 'expo-router';
import { StyleSheet } from 'react-native';
export default function HomeScreen() {
  
    return <Redirect href={"./(auth)/"}/>;
  
}
const styles = StyleSheet.create({
img: {
aspectRatio: 0.8,
resizeMode: 'contain'
}});

