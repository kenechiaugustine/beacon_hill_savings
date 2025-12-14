import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '../../api';
import type { IAuthenticateWithGoogleArgs, IAuthenticationResponse, ILoginWithEmailArgs, IRegisterUserArgs } from './interface';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithReauth,
  endpoints: builder => ({
    registerUser: builder.mutation<IAuthenticationResponse, IRegisterUserArgs>({
      query: body => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
    loginWithEmail: builder.mutation<IAuthenticationResponse, ILoginWithEmailArgs>({
      query: body => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
    loginWithGoogle: builder.mutation<IAuthenticationResponse, IAuthenticateWithGoogleArgs>({
      query: body => ({
        url: '/auth/authenticate-with-google',
        method: 'POST',
        body,
      }),
    }),
    refreshToken: builder.mutation<IAuthenticationResponse, { refresh_token: string }>({
      query: body => ({
        url: '/auth/refresh-token',
        method: 'POST',
        body,
      })
    })
  }),
});

export const {
  useRegisterUserMutation,
  useLoginWithEmailMutation,
  useLoginWithGoogleMutation,
  useRefreshTokenMutation,
} = authApi;
