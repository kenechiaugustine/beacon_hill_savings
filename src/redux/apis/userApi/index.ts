import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '../../api';
import type { IUser } from './interface';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithReauth,
  endpoints: builder => ({
    getMe: builder.query<IUser, void>({
      query: () => '/user/me',
    }),
  }),
});

export const { useGetMeQuery } = userApi;
