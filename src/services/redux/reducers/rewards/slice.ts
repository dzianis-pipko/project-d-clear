import { createSlice } from '@reduxjs/toolkit';
import resetAction, { createRewardThunk, fetchRewardDetailsDataThunk, fetchRewardsDataThunk } from './actions';
import { reducerName as name, UsersRewardsState } from './types';
import { Reward, RewardsResponse } from '../../../api/rewards';

const initialState: UsersRewardsState = {
    loading: false,
    data: {} as RewardsResponse,
    detailsData: {} as Reward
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
            .addCase(fetchRewardsDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchRewardsDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchRewardsDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(fetchRewardDetailsDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchRewardDetailsDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.detailsData = action.payload;
            })
            .addCase(fetchRewardDetailsDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(createRewardThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(createRewardThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createRewardThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const reducer = slice.reducer;