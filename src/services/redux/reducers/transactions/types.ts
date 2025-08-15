import { TransactionResponse } from "../../../api/transactions";

export const reducerName = 'transactions';

export type UsersTransactiosState = {
    data: TransactionResponse;
    error?: string;
    loading: boolean;
}