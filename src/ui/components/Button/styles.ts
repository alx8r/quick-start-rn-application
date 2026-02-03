import { StyleSheet } from 'react-native';
import globalStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 28,
  },
  text: {
    fontSize: globalStyles.sizes.xxl,
    fontFamily: globalStyles.fonts.sfProDisplayMedium,
    color: globalStyles.colors.white,
    fontWeight: 500,
  },
  filled: {
    backgroundColor: globalStyles.colors.blue,
  },
  outlined: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: globalStyles.colors.blue,
  },
});

export default styles;
