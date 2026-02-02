import { StyleSheet } from 'react-native';
import globalStyles from 'styles/globals';

const styles = StyleSheet.create({
  header: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  error: {
    marginBottom: 2,
    marginRight: 8,
    color: globalStyles.colors.red,
    fontSize: globalStyles.sizes.m,
    fontFamily: globalStyles.fonts.sfProDisplayRegular,
    zIndex: 1,
  },
  inputContainer: {
    height: 50,
    borderWidth: 1,
    borderRadius: 28,
    borderColor: globalStyles.colors.darkGray,
  },
  input: {
    height: 50,
    paddingLeft: 12,
    paddingRight: 12,
    color: globalStyles.colors.white,
    fontSize: globalStyles.sizes.xl,
    fontFamily: globalStyles.fonts.sfProDisplayRegular,
  },
});

export default styles;
