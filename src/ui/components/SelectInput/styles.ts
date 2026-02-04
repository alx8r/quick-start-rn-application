import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: 50,
      paddingHorizontal: 8,
      borderWidth: 1,
      borderRadius: 28,
      borderColor: globalStyles.colors.primaryButtonBorder,
    },
    piker: {
      width: '100%',
      color: globalStyles.colors.primaryText,
      fontSize: globalStyles.sizes.xxl,
      fontFamily: globalStyles.fonts.sfProDisplaySemiBold,
      fontWeight: '500',
    },
    item: {
      color: globalStyles.colors.primaryText,
      fontSize: globalStyles.sizes.xxl,
      fontFamily: globalStyles.fonts.sfProDisplaySemiBold,
      fontWeight: '500',
    },
  });
};

export default getStyles;
