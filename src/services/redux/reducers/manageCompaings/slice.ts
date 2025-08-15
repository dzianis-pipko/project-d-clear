import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, ManageTeamState } from './types';
import { clearCompaingsAction, createCompaingsThunk, fetchCampaignsDetailsThunk, fetchCompaingsThunk, updateCompaingsThunk } from './actions';
import resetAction from './actions';
import { IForm } from '../../../api/compaings';

const initialState: ManageTeamState = {
    loading: false,
    forms: [],
    selectedForm: {} as IForm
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
            .addCase(clearCompaingsAction, (state) => {
                state.selectedForm = {} as IForm;
            });

        builder
            .addCase(fetchCompaingsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchCompaingsThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.forms = action.payload.results;
            })
            .addCase(fetchCompaingsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
            
        builder
            .addCase(fetchCampaignsDetailsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchCampaignsDetailsThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedForm = action.payload;
            })
            .addCase(fetchCampaignsDetailsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(createCompaingsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(createCompaingsThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createCompaingsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(updateCompaingsThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(updateCompaingsThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(updateCompaingsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const reducer = slice.reducer;