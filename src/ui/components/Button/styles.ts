import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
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
      color: globalStyles.colors.primaryText,
      fontWeight: 500,
    },
    filled: {
      backgroundColor: globalStyles.colors.primaryButtonBackground,
    },
    outlined: {
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: globalStyles.colors.primaryButtonBorder,
    },
  });
};

export default getStyles;
