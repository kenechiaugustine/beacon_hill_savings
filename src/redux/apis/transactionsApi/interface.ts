export interface ITransaction {
    id: string;
    user_id: string;
    transaction_type: string;
    amount: number;
    status: string;
    reference: string;
    description: string;
    balance_before: number;
    balance_after: number;
    created_at: string;
}

export interface IDepositWithdrawRequest {
    amount: number;
}

export interface IGetTransactionsRequest {
    page?: number;
    limit?: number;
}
