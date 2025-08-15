import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { reducerName } from './types';
import { IForm, fetchUsersCompaignsPoolsApi, fetchUsersCompaignsVotedPoolsApi, fetchUsersPoolsDetailDataApi, sendUsersPoolResponseApi } from '../../../api/compaings';
import { BrokerOrnization } from '../../../api/broker';

export const setPoolDataAction = createAction<BrokerOrnization>(`${reducerName}/setPoolDataAction`);
export const setControlNumberAction = createAction<string>(`${reducerName}/setControlNumberAction`);

export const fetchUsersPoolsThunk = createAsyncThunk<
    IForm[],
    string,
    { rejectValue: string }
>(`${reducerName}/fetchCompaingsThunk`, async (org_id, { rejectWithValue }) => {
    try {
        const response = await fetchUsersCompaignsPoolsApi(org_id);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const fetchUsersVotedPoolsThunk = createAsyncThunk<
    IForm[],
    string,
    { rejectValue: string }
>(`${reducerName}/fetchUsersVotedPoolsThunk`, async (org_id, { rejectWithValue }) => {
    try {
        const response = await fetchUsersCompaignsVotedPoolsApi(org_id);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const fetchUsersPoolsDetailDataThunk = createAsyncThunk<
    IForm,
    string,
    { rejectValue: string }
>(`${reducerName}/fetchUsersPoolsDetailDataThunk`, async (pool_id, { rejectWithValue }) => {
    try {
        const response = await fetchUsersPoolsDetailDataApi(pool_id);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const sendUsersPoolThunk = createAsyncThunk<
    any,
    {pool_id: string, data: {[key: string]: string}},
    { rejectValue: string }
>(`${reducerName}/fetchCompaingsThunk`, async (request, { rejectWithValue }) => {
    try {
        const response = await sendUsersPoolResponseApi(request.pool_id, request.data);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;