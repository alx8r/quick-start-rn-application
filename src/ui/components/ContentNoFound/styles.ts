import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 16,
    fontSize: 32,
    color: globalsStyles.colors.gray,
    fontFamily: globalsStyles.fonts.sfProDisplayRegular,
    fontWeight: '400',
  },
});

export default styles;
