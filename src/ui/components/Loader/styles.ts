import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    height: 48,
    width: 48,
  },
  loader: {
    transform: [
      {
        rotate: `${0.6 * Math.PI}rad`,
      },
    ],
  },
});

export default styles;
