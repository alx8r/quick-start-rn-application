import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '@env';
import { ApiUrls, authHeaders, HttpMethods } from 'api';
import { FindLeaderboardUsersDto } from '../dtos';

export const leaderboardService = createApi({
  reducerPath: 'leaderboardService',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: authHeaders,
  }),
  endpoints: (build) => ({
    findLeaderboardUsers: build.query<FindLeaderboardUsersDto, void>({
      query: () => ({
        url: ApiUrls.FindLeaderboardUsers,
        method: HttpMethods.GET,
      }),
    }),
  }),
});
