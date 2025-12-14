import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '../../api';
import type { IAdminCreditRequest, IGetUsersRequest, IGetUsersResponse, IPromoteUserRequest, IUpdateUserRequest } from './interface';
import type { IUser } from '../userApi/interface';
import type { ITransaction } from '../transactionsApi/interface';

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: baseQueryWithReauth,
  endpoints: builder => ({
    getUsers: builder.query<IGetUsersResponse, IGetUsersRequest>({
      query: (params) => ({
        url: '/admin/users',
        params,
      }),
    }),
    getUserById: builder.query<IUser, string>({
      query: (user_id) => `/admin/users/${user_id}`,
    }),
    updateUser: builder.mutation<void, IUpdateUserRequest>({
      query: ({ user_id, ...body }) => ({
        url: `/admin/users/${user_id}`,
        method: 'PUT',
        body,
      }),
    }),
    deleteUser: builder.mutation<void, string>({
      query: (user_id) => ({
        url: `/admin/users/${user_id}`,
        method: 'DELETE',
      }),
    }),
    promoteUser: builder.mutation<void, IPromoteUserRequest>({
      query: (body) => ({
        url: '/admin/promote-user',
        method: 'POST',
        body,
      }),
    }),
    creditUser: builder.mutation<ITransaction, IAdminCreditRequest>({
      query: (body) => ({
        url: '/admin/credit-user',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
  usePromoteUserMutation,
  useCreditUserMutation,
} = adminApi;
