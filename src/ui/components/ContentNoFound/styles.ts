import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      marginTop: 16,
      fontSize: 32,
      color: globalStyles.colors.primaryNocontentText,
      fontFamily: globalStyles.fonts.sfProDisplayRegular,
      fontWeight: '400',
    },
  });
};

export default getStyles;
