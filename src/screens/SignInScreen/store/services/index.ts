import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '@env';
import { ApiUrls, DefaultHeadres, HttpMethods } from 'api';
import { SignInRequestDto, SignInResponseDto } from '../dtos';

export const signInService = createApi({
  reducerPath: 'signInService',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (build) => ({
    signIn: build.mutation<SignInResponseDto, SignInRequestDto>({
      query: (body: SignInRequestDto) => ({
        url: ApiUrls.UserSignIn,
        method: HttpMethods.POST,
        headers: DefaultHeadres,
        body: JSON.stringify(body),
      }),
    }),
  }),
});
