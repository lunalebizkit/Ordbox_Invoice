import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { createContext, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Portal, Snackbar } from 'react-native-paper';

export const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [showAction, setShowAction] = useState(false);
  const colorScheme = useColorScheme();

  const showSnackbar = (msg, withAction = false) => {
    setMessage(msg);
    setShowAction(withAction);
    setVisible(true);
  };

  const hideSnackbar = () => setVisible(false);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Portal>
        <Snackbar
          visible={visible}
          onDismiss={hideSnackbar}
          duration={3000}
          action={
            showAction
              ? {
                  label: 'OK',
                  onPress: hideSnackbar,
                  textColor: Colors.white,
                }
              : undefined
          }
          wrapperStyle={{top: 90}}
          style={{backgroundColor: Colors.bluedark}}
        >
          <Text style={styles.darkText}>
          {message}
          </Text>
        </Snackbar>
      </Portal>
    </SnackbarContext.Provider>
  );
};
const styles = StyleSheet.create({
  darkText: {
    color: Colors.dark.text
  }
});
