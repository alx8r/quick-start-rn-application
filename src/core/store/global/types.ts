import { ColorSchemeTypeEnum } from 'styles/globals';

export interface IState {
  user?: {
    id: number;
    email: string;
    accessToken: string;
    refreshToken: string;
  };
  settings: {
    language: string;
    colorTheme: ColorSchemeTypeEnum;
  };
  alert: {
    visible: boolean;
    message: string | undefined;
  };
}
