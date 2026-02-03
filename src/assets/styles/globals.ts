import { Dimensions } from 'react-native';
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

export enum ColorsEnum {
  black = 'rgba(9, 12, 21, 1)',
  dark = 'rgba(25, 27, 40, 1)',
  darkSea = 'rgba(0, 31, 79, 1)',
  white = 'rgba(255, 255, 255, 1)',
  gray = 'rgba(149, 149, 149, 1)',
  darkGray = 'rgba(102, 108, 124, 1)',
  blue = 'rgba(1, 102, 254, 1)',
  red = 'rgba(255, 0, 0, 1)',
}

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

export type GlobalStylesType = {
  fonts: typeof FontsEnum;
  sizes: typeof SizesEnum;
  colors: typeof ColorsEnum;
  gradients: GradientsType;
  defaultOpacity: number;
  defaultLineHeight: number;
};

const globalsStyles: GlobalStylesType = {
  fonts: FontsEnum,
  sizes: SizesEnum,
  colors: ColorsEnum,
  gradients: {
    main: {
      angle: 360,
      location: [0, 1],
      colors: [ColorsEnum.black, ColorsEnum.darkSea],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  defaultOpacity: 0.6,
  defaultLineHeight: 14.4,
};

export default globalsStyles;
