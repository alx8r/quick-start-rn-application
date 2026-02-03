import { StyleSheet } from 'react-native';
import globalStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 32,
    marginBottom: 32,
    justifyContent: 'flex-end',
  },
  innerContainer: {},
  body: {
    width: '100%',
    backgroundColor: globalStyles.colors.dark,
    padding: 12,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: globalStyles.colors.darkSea,
  },
  text: {
    fontSize: globalStyles.sizes.l,
    fontFamily: globalStyles.fonts.sfProDisplayRegular,
    color: globalStyles.colors.white,
  },
});

export default styles;
