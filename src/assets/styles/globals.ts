import { Dimensions } from 'react-native';
export const screenDimensions = Dimensions.get('screen');
export const swipePuzzleBoardWidth = Math.round(
  screenDimensions.width - screenDimensions.width * 0.1,
);

enum FontsEnum {
  varelaRoundRegular = 'VarelaRound-Regular',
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
  dark = '#191919',
  white = '#FFFFFF',
  lightGray = '#F2F2F2',
  gray = '#E7E7E7',
  darkGray = '#999999',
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
