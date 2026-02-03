import globalStyles from 'styles/globals';

export const tabBarItemStyle: object = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

export const tabBarHeaderStyle: object = {
  backgroundColor: globalStyles.colors.black,
};

export const tabBarStyle: object = {
  backgroundColor: globalStyles.colors.dark,
  borderColor: globalStyles.colors.dark,
};

export const tabBarLabelStyle: object = {
  fontSize: globalStyles.sizes.s,
  fontFamily: globalStyles.fonts.sfProDisplayMedium,
};

export const tabBarLabelStyleFocused: object = {
  color: globalStyles.colors.white,
  fontSize: globalStyles.sizes.s,
};

export const stackHeaderTitleStyle: object = {
  fontSize: 34,
  fontWeight: '700',
  fontFamily: globalStyles.fonts.sfProDisplayBold,
  color: globalStyles.colors.white,
};

export const tabHeaderTitleStyle: object = {
  fontSize: 34,
  fontWeight: '700',
  fontFamily: globalStyles.fonts.sfProDisplayBold,
};

export const contentStyle: object = {
  flex: 1,
  backgroundColor: globalStyles.colors.black,
};
