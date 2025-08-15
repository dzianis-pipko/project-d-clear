import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, BrokersState } from './types';
import resetAction, { fetchBrokerOrganizationsDataThunk } from './actions';

const initialState: BrokersState = {
    loading: false,
    data: []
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
            .addCase(fetchBrokerOrganizationsDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchBrokerOrganizationsDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchBrokerOrganizationsDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });

    },
});

export const reducer = slice.reducer;
