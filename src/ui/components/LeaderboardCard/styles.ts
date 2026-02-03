import { StyleSheet } from 'react-native';
import globalsStyles from 'styles/globals';

const styles = StyleSheet.create({
  container: {
    height: 66,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: globalsStyles.colors.dark,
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
    fontFamily: globalsStyles.fonts.sfProDisplayRegular,
    fontSize: globalsStyles.sizes.l,
    fontWeight: 400,
    color: globalsStyles.colors.white,
  },
  blackText: {
    fontFamily: globalsStyles.fonts.sfProDisplaySemiBold,
    fontSize: globalsStyles.sizes.l,
    fontWeight: 600,
    color: globalsStyles.colors.white,
  },
  currentAccount: {
    color: globalsStyles.colors.blue,
  },
});

export default styles;
