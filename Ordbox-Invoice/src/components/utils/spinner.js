import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from "../../constants/theme";

const Spinner = ({ isShowSpinner }) => {
  return (
    isShowSpinner &&
    <SafeAreaProvider>
      <SafeAreaView style={[styles.spinnerContainer, styles.spinnerHorizontal]}>
        <ActivityIndicator size="large" color={Colors.bluelite} />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({

  spinnerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  spinnerHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
});

export default Spinner;