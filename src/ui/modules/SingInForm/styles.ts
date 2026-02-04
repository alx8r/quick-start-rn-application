import { StyleSheet } from 'react-native';

const getStyles = () => {
  return StyleSheet.create({
    inputContainer: {
      marginTop: 10,
    },
    buttonContainer: {
      marginTop: 14,
      alignItems: 'center',
    },
    logoContainer: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export default getStyles;
