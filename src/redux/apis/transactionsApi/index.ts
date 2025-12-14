import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '../../api';
import type { ITransaction, IDepositWithdrawRequest, IGetTransactionsRequest } from './interface';

export const transactionsApi = createApi({
    reducerPath: 'transactionsApi',
    baseQuery: baseQueryWithReauth,
    endpoints: builder => ({
        deposit: builder.mutation<ITransaction, IDepositWithdrawRequest>({
            query: (body) => ({
                url: '/transactions/deposit',
                method: 'POST',
                body,
            }),
        }),
        withdraw: builder.mutation<ITransaction, IDepositWithdrawRequest>({
            query: (body) => ({
                url: '/transactions/withdraw',
                method: 'POST',
                body,
            }),
        }),
        getTransactions: builder.query<ITransaction[], IGetTransactionsRequest>({
            query: (params) => ({
                url: '/transactions/transactions',
                params,
            }),
        }),
    }),
});

export const {
    useDepositMutation,
    useWithdrawMutation,
    useGetTransactionsQuery,
} = transactionsApi;
