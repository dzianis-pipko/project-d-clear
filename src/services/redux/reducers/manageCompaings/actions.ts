import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { reducerName } from './types';
import { IForm, RequestFetchDetailCompaings, ResponseFetchCompaings, createCompaingsApi, fetchCompaingDetailsApi, fetchCompaingsApi, removeCompaingsApi, updateCompaingsApi } from '../../../api/compaings';

export const addNewFormAction = createAction<IForm>(`${reducerName}/addNewFormAction`);
export const removeFormAction = createAction<string>(`${reducerName}/removeFormAction`);
export const editFormAction = createAction<IForm>(`${reducerName}/editFormAction`);
export const clearCompaingsAction = createAction(`${reducerName}/clearCompaingsAction`);

export const fetchCompaingsThunk = createAsyncThunk<
    ResponseFetchCompaings,
    undefined,
    { rejectValue: string }
>(`${reducerName}/fetchCompaingsThunk`, async (_, { rejectWithValue }) => {
    try {
        const response = await fetchCompaingsApi();
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const fetchCampaignsDetailsThunk = createAsyncThunk<
    IForm,
    RequestFetchDetailCompaings,
    { rejectValue: string }
>(`${reducerName}/fetchCampaignsDetailsThunk`, async (request, { rejectWithValue }) => {
    try {
        const response = await fetchCompaingDetailsApi(request.id);
        return response.data;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const createCompaingsThunk = createAsyncThunk<
    any,
    IForm,
    { rejectValue: string }
>(`${reducerName}/createCompaingsThunk`, async (request, { rejectWithValue }) => {
    try {
        const formData = new FormData();

        for (const key in request) {
            if (key === 'json_data') {
                formData.append(key, JSON.stringify(request[key]));
            } else {
                //@ts-ignore
                formData.append(key, request[key]);
            }
        }
        const response = await createCompaingsApi(formData);
        return response;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const updateCompaingsThunk = createAsyncThunk<
    any,
    { id: string, data: IForm },
    { rejectValue: string }
>(`${reducerName}/updateCompaingsThunk`, async (request, { rejectWithValue }) => {
    try {
        const formData = new FormData();
        for (const key in request.data) {
            if (key === 'json_data') {
                formData.append(key, JSON.stringify(request.data[key]));
            } else {
                //@ts-ignore
                formData.append(key, request.data[key]);
            }
        }
        const response = await updateCompaingsApi(request.id, formData);
        return response;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});

export const removeCompaingsThunk = createAsyncThunk<
    any,
    string,
    { rejectValue: string }
>(`${reducerName}/removeCompaingsThunk`, async (id, { rejectWithValue, dispatch }) => {
    try {
        const response = await removeCompaingsApi(id);
        dispatch(fetchCompaingsThunk());
        return response;
    } catch (e) {
        return rejectWithValue(e as string);
    }
});


const resetAction = createAction(`${reducerName}/reset`);
export default resetAction;