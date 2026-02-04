export interface IState {
  user?: {
    id: number;
    email: string;
    accessToken: string;
    refreshToken: string;
  };
  settings: {
    language: string;
  };
  alert: {
    visible: boolean;
    message: string | undefined;
  };
}
