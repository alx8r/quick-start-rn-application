import { StyleSheet } from 'react-native';

const getStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    innerContainer: {
      flex: 1,
      display: 'flex',
      marginHorizontal: 46,
      marginTop: '45%',
    },
    loader: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export default getStyles;
