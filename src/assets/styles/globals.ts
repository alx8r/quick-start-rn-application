import { Dimensions } from 'react-native';
export const screenDimensions = Dimensions.get('screen');
export const swipePuzzleBoardWidth = Math.round(
  screenDimensions.width - screenDimensions.width * 0.1,
);

enum FontsEnum {
  sfProDisplayBlack = 'SF-Pro-Display-Black',
  sfProDisplayBold = 'SF-Pro-Display-Bold',
  sfProDisplayRegular = 'SF-Pro-Display-Regular',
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
  white = '#FFFFFF',
  lightGray = '#F2F2F2',
  gray = 'rgba(149, 149, 149, 1)',
  darkGray = 'rgba(102, 108, 124, 1)',
  yellow = '#FBE8A6',
  orange = '#F4976C',
  darkOrange = '#E28B63',
  red = '#EC5656',
  green = '#7DEC56',
}

export type GradientType = {
  angle: number;
  location: number[];
  colors: string[];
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
      angle: 45,
      location: [0, 0.16, 1],
      colors: [ColorsEnum.darkOrange, ColorsEnum.orange, ColorsEnum.yellow],
    },
  },
  defaultOpacity: 0.6,
  defaultLineHeight: 14.4,
};

export default globalsStyles;
