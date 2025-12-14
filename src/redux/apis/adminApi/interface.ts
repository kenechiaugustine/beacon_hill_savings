import type { IUser } from "../userApi/interface";

export interface IGetUsersRequest {
    page?: number;
    limit?: number;
    search?: string;
}

export interface IGetUsersResponse {
    users: IUser[];
}

export interface IUpdateUserRequest {
    user_id: string;
    full_name?: string;
    email?: string;
    phone?: string;
    role?: string;
    account_balance?: number;
    is_active?: boolean;
    is_blocked?: boolean;
    full_address?: string;
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zip_code?: string;
}

export interface IPromoteUserRequest {
    user_id: string;
    admin_secret_key: string;
}

export interface IAdminCreditRequest {
    user_id: string;
    amount: number;
    description?: string;
}
