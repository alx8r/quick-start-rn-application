import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: globalsStyles.colors.black,
  },
  innerContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    marginHorizontal: 46,
  },
});

export default styles;
