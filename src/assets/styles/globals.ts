/* eslint-disable @typescript-eslint/no-duplicate-enum-values */
import { TFunction } from 'i18next';
import { ColorSchemeName, Dimensions } from 'react-native';
export const screenDimensions = Dimensions.get('screen');
export const swipePuzzleBoardWidth = Math.round(
  screenDimensions.width - screenDimensions.width * 0.1,
);

enum FontsEnum {
  sfProDisplayBlack = 'SF-Pro-Display-Black',
  sfProDisplayBold = 'SF-Pro-Display-Bold',
  sfProDisplayRegular = 'SF-Pro-Display-Regular',
  sfProDisplayMedium = 'SF-Pro-Display-Medium',
  sfProDisplaySemiBold = 'SF-Pro-Display-Semibold',
}

export enum SizesEnum {
  xs = 8,
  s = 10,
  m = 12,
  l = 14,
  xl = 16,
  xxl = 18,
  xxxl = 20,
}

export enum DarkSchemeColorsEnum {
  // Backgrounds
  primaryBackground = 'rgba(9, 12, 21, 1)',
  secondaryBackground = 'rgba(0, 31, 79, 1)',
  tertiaryBackground = 'rgba(25, 27, 40, 1)',

  // Texts
  primaryText = 'rgba(255, 255, 255, 1)',
  secondaryText = 'rgba(102, 108, 124, 1)',
  tertiaryText = 'rgba(149, 149, 149, 1)',
  quaternaryText = 'rgba(1, 102, 254, 1)',

  // Tabbar
  primaryTabBarBackground = 'rgba(25, 27, 40, 1)',

  primaryTabBarIcon = 'rgba(255, 255, 255, 1)',
  secondaryTabBarIcon = 'rgba(102, 108, 124, 1)',

  // Errors
  primaryErrorText = 'rgba(255, 0, 0, 1)',

  // Buttons
  primaryButtonBackground = 'rgba(1, 102, 254, 1)',

  primaryButtonBorder = 'rgba(1, 102, 254, 1)',

  // Inputs
  primaryInputBorder = 'rgba(102, 108, 124, 1)',

  // Icons
  primaryExpertGGIcon = 'rgba(244, 245, 247, 1)',
  primaryNoContentIcon = 'rgba(149, 149, 149, 1)',
  primaryNocontentText = 'rgba(149, 149, 149, 1)',

  // Gradients
  primaryGradientStart = 'rgba(9, 12, 21, 1)',
  primaryGradientEnd = 'rgba(0, 31, 79, 1)',
}

export enum LightSchemeColorsEnum {
  // Backgrounds
  primaryBackground = 'rgba(255, 255, 255, 1)',
  secondaryBackground = 'rgba(240, 244, 250, 1)',
  tertiaryBackground = 'rgba(244, 245, 247, 1)',

  // Texts
  primaryText = 'rgba(9, 12, 21, 1)',
  secondaryText = 'rgba(102, 108, 124, 1)',
  tertiaryText = 'rgba(149, 149, 149, 1)',
  quaternaryText = 'rgba(1, 102, 254, 1)',

  // Tabbar
  primaryTabBarBackground = 'rgba(255, 255, 255, 0.95)',

  primaryTabBarIcon = 'rgba(9, 12, 21, 1)',
  secondaryTabBarIcon = 'rgba(149, 149, 149, 1)',

  // Errors
  primaryErrorText = 'rgba(220, 38, 38, 1)',

  // Buttons
  primaryButtonBackground = 'rgba(1, 102, 254, 1)',
  primaryButtonBorder = 'rgba(1, 102, 254, 1)',

  // Inputs
  primaryInputBorder = 'rgba(209, 213, 219, 1)',

  // Icons
  primaryExpertGGIcon = 'rgba(9, 12, 21, 1)',
  primaryNoContentIcon = 'rgba(180, 185, 200, 1)',
  primaryNocontentText = 'rgba(149, 149, 149, 1)',

  // Gradients
  primaryGradientStart = 'rgba(123, 176, 255, 1)',
  primaryGradientEnd = 'rgba(252, 252, 252, 1)',
}

export enum ColorSchemeTypeEnum {
  dark = 'dark',
  light = 'light',
}

export type ColorSchemeItemType = {
  label: string;
  value: ColorSchemeTypeEnum;
};

export const getColorSchemes = (t: TFunction<'translation', undefined>): ColorSchemeItemType[] => {
  return [
    {
      label: t('colorSchemes.dark'),
      value: ColorSchemeTypeEnum.dark,
    },
    { label: t('colorSchemes.light'), value: ColorSchemeTypeEnum.light },
  ];
};

export enum ButtonTypeEnum {
  filled = 'filled',
  outlined = 'outlined',
}

export type GradientType = {
  angle: number;
  location: number[];
  colors: string[];
  start: { x: number; y: number };
  end: { x: number; y: number };
};

export type GradientsType = {
  main: GradientType;
};

export type ColorSchemeType = typeof DarkSchemeColorsEnum | typeof LightSchemeColorsEnum;

export const getColorSchemeType = (scheme: ColorSchemeName): ColorSchemeType => {
  switch (scheme) {
    case 'dark':
    case 'unspecified':
      return DarkSchemeColorsEnum;
    case 'light':
      return LightSchemeColorsEnum;
    default:
      return DarkSchemeColorsEnum;
  }
};

export interface GlobalStylesType<T extends ColorSchemeType> {
  fonts: typeof FontsEnum;
  sizes: typeof SizesEnum;
  colors: T;
  gradients: GradientsType;
  defaultOpacity: number;
  defaultLineHeight: number;
}

const getGlobalStyles = <T extends ColorSchemeType>(colors: T): GlobalStylesType<T> => ({
  fonts: FontsEnum,
  sizes: SizesEnum,
  colors: colors,
  gradients: {
    main: {
      angle: 360,
      location: [0, 1],
      colors: [colors.primaryGradientStart, colors.primaryGradientEnd],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  defaultOpacity: 0.6,
  defaultLineHeight: 14.4,
});

export default getGlobalStyles;
