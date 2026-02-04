import { StyleSheet } from 'react-native';
import getGlobalStyles, { ColorSchemeType } from 'styles/globals';

const getStyles = (schemeType: ColorSchemeType) => {
  const globalStyles = getGlobalStyles(schemeType);

  return StyleSheet.create({
    container: {
      height: 66,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: globalStyles.colors.tertiaryBackground,
      paddingHorizontal: 12,
      paddingVertical: 17,
      borderRadius: 8,
    },
    userContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    positionContainer: {
      marginRight: 16,
    },
    avatar: {
      height: 32,
      width: 32,
      borderRadius: 100,
    },
    usernameContainer: {
      marginLeft: 8,
    },
    regularText: {
      fontFamily: globalStyles.fonts.sfProDisplayRegular,
      fontSize: globalStyles.sizes.l,
      fontWeight: 400,
      color: globalStyles.colors.primaryText,
    },
    semiboldText: {
      fontFamily: globalStyles.fonts.sfProDisplaySemiBold,
      fontSize: globalStyles.sizes.l,
      fontWeight: 600,
      color: globalStyles.colors.primaryText,
    },
    currentAccount: {
      color: globalStyles.colors.quaternaryText,
    },
  });
};

export default getStyles;
