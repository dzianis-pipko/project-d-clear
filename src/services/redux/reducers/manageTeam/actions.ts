import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { reducerName } from './types';
import { AddOrganizationTeamMemberRequest, RemoveOrganizationTeamMemberRequest, TeamOrganizationResponse, addOrganizationTeamMemberApi, fetchOrganizationTeamApi, removeOrganizationTeamMemberApi } from '../../../api/team';

// export const addNewTeamMemberAction = createAction(`${reducerName}/addNewTeamMember`);
// export const removeTeamMemberAction = createAction<number>(`${reducerName}/removeTeamMember`);
export const editTeamMemberAction = createAction(`${reducerName}/editTeamMember`);


export const fetchOrganizationTeamDataThunk = createAsyncThunk<
    TeamOrganizationResponse,
    undefined,
    { rejectValue: string }
>(`${reducerName}/fetchOrganizationTeamDataThunk`, async (_, { rejectWithValue }) => {
    try {
        const response = await fetchOrganizationTeamApi();
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const addOrganizationTeamMemberThunk = createAsyncThunk<
    void,
    AddOrganizationTeamMemberRequest,
    { rejectValue: string }
>(`${reducerName}/addOrganizationTeamMemberThunk`, async (request, { rejectWithValue }) => {
    try {
        const response = await addOrganizationTeamMemberApi(request);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const removeOrganizationTeamMemberThunk = createAsyncThunk<
    void,
    RemoveOrganizationTeamMemberRequest,
    { rejectValue: string }
>(`${reducerName}/removeOrganizationTeamMemberThunk`, async (request, { rejectWithValue, dispatch }) => {
    try {
        const response = await removeOrganizationTeamMemberApi(request);
        dispatch(fetchOrganizationTeamDataThunk());
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});



const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;