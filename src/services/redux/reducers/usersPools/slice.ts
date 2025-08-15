import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, UsersPoolsState } from './types';
import { fetchUsersPoolsDetailDataThunk, fetchUsersPoolsThunk, setPoolDataAction, setControlNumberAction, fetchUsersVotedPoolsThunk } from './actions';
import resetAction from './actions';
import { IForm } from '../../../api/compaings';
import { BrokerOrnization } from '../../../api/broker';

const initialState: UsersPoolsState = {
    loading: false,
    forms: [],
    votedForms: [],
    organizationData: {} as BrokerOrnization,
    selectedPoolsData: {} as IForm,
    controlNumber: ''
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
            .addCase(setPoolDataAction, (state, action) => {
                state.organizationData = action.payload;
            });

        builder
            .addCase(setControlNumberAction, (state, action) => {
                state.controlNumber = action.payload;
            });

        builder
            .addCase(fetchUsersPoolsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchUsersPoolsThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.forms = action.payload;
            })
            .addCase(fetchUsersPoolsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(fetchUsersVotedPoolsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchUsersVotedPoolsThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.votedForms = action.payload;
            })
            .addCase(fetchUsersVotedPoolsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(fetchUsersPoolsDetailDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchUsersPoolsDetailDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedPoolsData = action.payload;
            })
            .addCase(fetchUsersPoolsDetailDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const reducer = slice.reducer;