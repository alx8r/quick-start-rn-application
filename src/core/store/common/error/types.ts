export type ApiErrorType = {
  message: {
    error: string;
    message: string;
    statusCode: number;
  };
  method: string;
  path: string;
  statusCode: number;
};
