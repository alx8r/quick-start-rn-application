import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: globalsStyles.colors.black,
  },
  innerContainer: {
    flex: 1,
    flexDirection: 'column-reverse',
  },
  buttonContainer: {
    marginHorizontal: 46,
    marginVertical: 32,
  },
});

export default styles;
