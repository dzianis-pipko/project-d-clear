import { createSlice } from '@reduxjs/toolkit';
import resetAction, { fetchTiersDataThunk, chooseTierDataThunk, setStripeUrlAction } from './actions';
import { reducerName as name, TiersState } from './types';

const initialState: TiersState = {
    loading: false,
    data: [],
    stripeUrl: null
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
            .addCase(setStripeUrlAction, (state, action) => {
                state.stripeUrl = action.payload;
            });

        builder
            .addCase(fetchTiersDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchTiersDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchTiersDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
 
        builder
            .addCase(chooseTierDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(chooseTierDataThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(chooseTierDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const reducer = slice.reducer;