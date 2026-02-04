import globalStyles, { ColorSchemeType } from 'styles/globals';

export const tabBarItemStyle: object = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

export const tabBarHeaderStyle = (ColorSchemeType: ColorSchemeType): object => ({
  backgroundColor: globalStyles(ColorSchemeType).colors.primaryBackground,
});

export const tabBarStyle = (ColorSchemeType: ColorSchemeType): object => ({
  backgroundColor: globalStyles(ColorSchemeType).colors.tertiaryBackground,
  borderColor: globalStyles(ColorSchemeType).colors.tertiaryBackground,
});

export const tabBarLabelStyle = (ColorSchemeType: ColorSchemeType): object => ({
  fontSize: globalStyles(ColorSchemeType).sizes.s,
  fontFamily: globalStyles(ColorSchemeType).fonts.sfProDisplayMedium,
});

export const tabBarLabelStyleFocused = (ColorSchemeType: ColorSchemeType): object => ({
  color: globalStyles(ColorSchemeType).colors.primaryText,
  fontSize: globalStyles(ColorSchemeType).sizes.s,
});

export const stackHeaderTitleStyle = (ColorSchemeType: ColorSchemeType): object => ({
  fontSize: 34,
  fontWeight: '700',
  fontFamily: globalStyles(ColorSchemeType).fonts.sfProDisplayBold,
  color: globalStyles(ColorSchemeType).colors.primaryText,
});

export const tabHeaderTitleStyle = (ColorSchemeType: ColorSchemeType): object => ({
  fontSize: 34,
  fontWeight: '700',
  fontFamily: globalStyles(ColorSchemeType).fonts.sfProDisplayBold,
});

export const contentStyle = (ColorSchemeType: ColorSchemeType): object => ({
  flex: 1,
  backgroundColor: globalStyles(ColorSchemeType).colors.primaryBackground,
});
