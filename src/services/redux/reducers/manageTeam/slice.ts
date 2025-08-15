import { createSlice } from '@reduxjs/toolkit';
import { reducerName as name, ManageTeamState } from './types';
import {addOrganizationTeamMemberThunk, fetchOrganizationTeamDataThunk, removeOrganizationTeamMemberThunk } from './actions';
import resetAction from './actions';

const initialState: ManageTeamState = {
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

        // builder
        //     .addCase(addNewTeamMemberAction, (state, action) => {
        //         state.data.push(action.payload);
        //     })

        // builder
        //     .addCase(removeTeamMemberAction, (state, action) => {
        //         state.data = state.data.filter(team => team.id !== action.payload)
        //     })

        // builder
        //     .addCase(editTeamMemberAction, (state, action) => {
        //         state.data = state.data.map(team => {
        //             if (team.id === action.payload.id) {
        //                 team = action.payload
        //             }
        //             return team;
        //         })
        //     })


        builder
            .addCase(fetchOrganizationTeamDataThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchOrganizationTeamDataThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            }).addCase(fetchOrganizationTeamDataThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(addOrganizationTeamMemberThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(addOrganizationTeamMemberThunk.fulfilled, (state) => {
                state.loading = false;
            }).addCase(addOrganizationTeamMemberThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(removeOrganizationTeamMemberThunk.pending, (state) => {
                state.loading = true;
                state.error = '';
            })
            .addCase(removeOrganizationTeamMemberThunk.fulfilled, (state) => {
                state.loading = false;
            }).addCase(removeOrganizationTeamMemberThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            

    },
});

export const reducer = slice.reducer;
