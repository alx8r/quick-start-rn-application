import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
    container: {
      marginHorizontal: 32,
      marginBottom: 32,
      justifyContent: 'flex-end',
    },
    innerContainer: {},
    body: {
      width: '100%',
      backgroundColor: globalStyles.colors.primaryBackground,
      padding: 12,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: globalStyles.colors.secondaryBackground,
    },
    text: {
      fontSize: globalStyles.sizes.l,
      fontFamily: globalStyles.fonts.sfProDisplayRegular,
      color: globalStyles.colors.primaryText,
    },
  });
};

export default getStyles;
