import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 50,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 28,
    borderColor: globalsStyles.colors.blue,
  },
  piker: {
    width: '100%',
    color: globalsStyles.colors.white,
    fontSize: globalsStyles.sizes.xxl,
    fontFamily: globalsStyles.fonts.sfProDisplaySemiBold,
    fontWeight: '500',
  },
  item: {
    color: globalsStyles.colors.white,
    fontSize: globalsStyles.sizes.xxl,
    fontFamily: globalsStyles.fonts.sfProDisplaySemiBold,
    fontWeight: '500',
  },
});

export default styles;
