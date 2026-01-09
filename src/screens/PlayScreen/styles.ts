import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    height: 124,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: globalsStyles.colors.dark,
    marginHorizontal: 10,
    marginVertical: 5,
  },
});

export default styles;
