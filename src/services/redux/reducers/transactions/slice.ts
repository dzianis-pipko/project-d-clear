import { createSlice } from '@reduxjs/toolkit';
import resetAction, { fetchTransactionsDataThunk } from './actions';
import { reducerName as name, UsersTransactiosState } from './types';
import { TransactionResponse } from '../../../api/transactions';

const initialState: UsersTransactiosState= {
    loading: false,
    data: {} as TransactionResponse
};

const slice = createSlice({
    name,
    initialState: {
        ...initialState,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(resetAction, () => {
                return {
                    ...initialState,
                };
            });

        builder
            .addCase(fetchTransactionsDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchTransactionsDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchTransactionsDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const reducer = slice.reducer;