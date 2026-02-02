import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '@env';
import { ApiUrls, defaultHeadres, HttpMethods } from 'api';
import { SignInRequestDto, SignInResponseDto } from '../dtos';

export const signInService = createApi({
  reducerPath: 'signInService',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL, prepareHeaders: defaultHeadres }),
  endpoints: (build) => ({
    signIn: build.mutation<SignInResponseDto, SignInRequestDto>({
      query: (body: SignInRequestDto) => ({
        url: ApiUrls.UserSignIn,
        method: HttpMethods.POST,
        body: JSON.stringify(body),
      }),
    }),
  }),
});
