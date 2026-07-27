import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, View } from "react-native";
import { Button } from "react-native-paper";
import { Colors } from "../../constants/theme";
const BotonCargarMas = ({onPress, title})=>{  
  const colorScheme = useColorScheme();

    return(
    <View style={styles.btnIconPlus}>
      <Button mode="contained-tonal" icon={"plus-box"} animated={true} size={60} iconColor={Colors.bluelite} onPress={onPress} textColor={colorScheme == 'dark' ? Colors.dark.text : "#2c2a2aab"} buttonColor={Colors.bckgn_defaultptimary}>{title != null ? title : 'CARGAR MAS'}</Button>
    </View>)
}
const styles = StyleSheet.create({
btnIconPlus:{
    position: 'absolute',
    bottom: 30,
    right: '10%',
}
});
export default BotonCargarMas;