import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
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
      color: globalStyles.colors.primaryErrorText,
      fontSize: globalStyles.sizes.m,
      fontFamily: globalStyles.fonts.sfProDisplayRegular,
      zIndex: 1,
    },
    inputContainer: {
      height: 50,
      borderWidth: 1,
      borderRadius: 28,
      borderColor: globalStyles.colors.primaryInputBorder,
    },
    input: {
      height: 50,
      paddingLeft: 12,
      paddingRight: 12,
      color: globalStyles.colors.primaryText,
      fontSize: globalStyles.sizes.xl,
      fontFamily: globalStyles.fonts.sfProDisplayRegular,
    },
  });
};

export default getStyles;
